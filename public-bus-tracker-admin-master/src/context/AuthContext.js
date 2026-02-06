import { createDataContext } from "./createDataContext";
import pbt from "../components/api/pbt";

const reducer = (state, action) => {
  switch (action.type) {
    case "signin":
      return { ...state, token: action.payload };
    case "getUser":
      return { ...state, user: action.payload };
    case "signout":
      return { user: null, errorMessage: "" };
    case "add_error":
      return { ...state, errorMessage: action.payload };
    case "loading":
      return { ...state, isLoadingInAuth: true };
    case "loaded":
      return { ...state, isLoadingInAuth: false };
    default:
      return state;
  }
};

const signin = (dispatch) => async ({ emailorphone, password }) => {
  try {
    dispatch({ type: "loading" });
    const response = await pbt.post("/auth/signin", { emailorphone, password });
    const { token, refreshToken } = response.data;
    dispatch({ type: "loaded" });
    dispatch({ type: "signin", payload: token });
    localStorage.setItem("token", token);
    localStorage.setItem("refreshToken", refreshToken);
  } catch (error) {
    console.log("error in sign " + error.message);
    dispatch({ type: "add_error", payload: "Signing in failed." });
  }
  dispatch({ type: "loaded" });
};

const createAdmin = (dispatch) => async ({ email, phone, password }) => {
  dispatch({ type: "loading" });
  try {
    await pbt.post("/auth/createadmin", {
      email,
      phone,
      password,
    });
    dispatch({ type: "loaded" });
  } catch (error) {
    dispatch({ type: "add_error", payload: "Creating Admin failed." });
  }
};
const signup = (dispatch) => async ({
  email,
  phone,
  password,
  firstName,
  lastName,
  image,
}) => {
  dispatch({ type: "loading" });

  const formData = new FormData();

  formData.append("email", email);
  formData.append("phone", phone);
  formData.append("password", password);
  formData.append("firstName", firstName);
  formData.append("lastName", lastName);
  formData.append("image", image);

  try {
    const response = await pbt.post("/auth/signup", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    const { token, refreshToken } = response.data;
    dispatch({ type: "loaded" });
    dispatch({ type: "signin", payload: token });
    localStorage.setItem("token", token);
    localStorage.setItem("refreshToken", refreshToken);
  } catch (error) {
    dispatch({ type: "add_error", payload: "Signing Up failed." });
  }
};

const signout = (dispatch) => async () => {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    dispatch({ type: "signout" });
  } catch (err) {
    dispatch({ type: "add_error", payload: "Signing out failed." });
  }
};

const getUser = (dispatch) => async () => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      dispatch({ type: "loading" });
      const response = await pbt.get("/auth/getuser");
      dispatch({ type: "getUser", payload: response.data });
      dispatch({ type: "loaded" });
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      dispatch({ type: "add_error", payload: "Token expired." });
    }
  } else {
    dispatch({ type: "loaded" });
  }
};

export const {
  Context: AuthContext,
  Provider: AuthProvider,
} = createDataContext(
  reducer,
  { signin, signout, createAdmin, signup, getUser },
  { user: null, token: null, errorMessage: "", isLoadingInAuth: true }
);
