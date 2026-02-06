import createDataContext from "./createDataContext";
import pbt from "../api/client";
import {
  storeUserToken,
  storeUserRefreshToken,
  getUserToken,
  getUserRefreshToken,
  removeUserToken,
} from "./authStorage";

const userReducer = (state, action) => {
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
    case "set_send_location":
      return { ...state, user: { ...state.user, active: action.payload } };
    case "set_active":
      return {
        ...state,
        user: {
          ...state.user,
          trackingParams: {
            ...state.user.trackingParams,
            active: action.payload,
          },
        },
      };
    case "set_tracking_bus_route":
      return {
        ...state,
        user: {
          ...state.user,
          trackingParams: {
            ...state.user.trackingParams,
            busRoute: action.payload,
          },
        },
      };
    case "set_tracking_bus_stop":
      return {
        ...state,
        user: {
          ...state.user,
          trackingParams: {
            ...state.user.trackingParams,
            busStop: action.payload,
          },
        },
      };
    case "set_tracking_bus":
      return {
        ...state,
        user: {
          ...state.user,
          trackingParams: {
            ...state.user.trackingParams,
            bus: action.payload,
          },
        },
      };
      case "set_device_token":
        return {
          ...state,
          user: {
            ...state.user,
            trackingParams: {
              ...state.user.trackingParams,
              deviceToken: action.payload,
            },
          },
        };
    default:
      return state;
  }
};

const getUser = (dispatch) => async () => {
  const token = await getUserToken();
  if (token) {
    try {
      dispatch({ type: "loading" });
      const response = await pbt.get("/auth/getUser");
      // const res1 = await pbt.get(`/busroute/${response.data.trackingParams.busRoute}`);
      // const res2 = await pbt.get(`/busstop/${response.data.trackingParams.busStop}`);
      // response.data.trackingParams.busRoute = res1.data;
      // response.data.trackingParams.busStop = res2.data.stop;
      dispatch({ type: "getUser", payload: response.data });
      dispatch({ type: "loaded" });
    } catch (error) {
      await removeUserToken();
      dispatch({ type: "add_error", payload: "Token expired." });
    }
  } else {
    dispatch({ type: "loaded" });
  }
};

const signin = (dispatch) => async ({ emailorphone, password }) => {
  try {
    dispatch({ type: "loading" });
    const response = await pbt.post("/auth/signin", { emailorphone, password });
    const { token, refreshToken } = response.data;
    dispatch({ type: "loaded" });
    dispatch({ type: "signin", payload: token });
    await storeUserToken(token);
    await storeUserRefreshToken(refreshToken);
    getUser(dispatch)();
  } catch (error) {
    console.log("error in sign " + error.message);
    dispatch({ type: "add_error", payload: "Signing in failed." });
  }
  dispatch({ type: "loaded" });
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
  formData.append("image", {
    name: "image",
    type: "image/jpeg",
    uri: image,
  });

  try {
    const response = await pbt.post("/auth/signup", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    const { token, refreshToken } = response.data;
    dispatch({ type: "loaded" });
    dispatch({ type: "signin", payload: token });
    await storeUserToken(token);
    await storeUserRefreshToken(refreshToken);
    getUser(dispatch)();
    return { ok: true };
  } catch (error) {
    dispatch({ type: "add_error", payload: "Signing Up failed." });
    return { ok: false, error: error };
  }
};

const signout = (dispatch) => async () => {
  try {
    await removeUserToken();
    dispatch({ type: "signout" });
  } catch (err) {
    dispatch({ type: "add_error", payload: "Signing out failed." });
  }
};

const startTracking = (dispatch) => async (bus, busStop,deviceToken) => {
  dispatch({ type: "loading" });
  try {
    await pbt.patch(`/user/starttracking`, {
      bus,
      busStop,
      deviceToken
    });
    dispatch({ type: "set_tracking_bus", payload: bus });
    dispatch({ type: "set_tracking_bus_stop", payload: busStop });
    dispatch({ type: "set_active", payload: true });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};
const stopTracking = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    await pbt.patch(`/user/stoptracking`);
    dispatch({ type: "set_active", payload: false });
    dispatch({ type: "loaded" });
  } catch (err) {
    console.log(err);
  }
};
const checkForTrackedBus = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/user/checkfortrackedbus`);
    console.log(response.data);
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const setSendLocation = (dispatch) => (value) => {
  dispatch({ type: "set_send_location", payload: value });
};

const setActive = (dispatch) => (value) => {
  dispatch({ type: "set_active", payload: value });
};

const setNotificationToken=(dispatch)=>(value)=>{
  dispatch({type:"set_device_token", payload: value});
}

const setTrackingBusRoute = (dispatch) => (value) => {
  dispatch({ type: "set_tracking_bus_route", payload: value });
};

const setTrackingBusStop = (dispatch) => (value) => {
  dispatch({ type: "set_tracking_bus_stop", payload: value });
};

const syncActive = (dispatch) => async () => {
  try {
    await pbt.patch("/user/toggleactive");
    const response = await pbt.get("/auth/getUser");
    dispatch({ type: "getUser", payload: response.data });
  } catch (err) {
    dispatch({ type: "add_error", payload: "Syncing failed" });
  }
};

const syncTrackingDetails = (dispatch) => async (data) => {
  try {
    const res = await pbt.patch("/user/trackingdetails", data);

    // if(!res.status.ok){
    //   console.log(res)
    // }
    const response = await pbt.get("/auth/getUser");
    // const res1 = await pbt.get(`/busroute/${response.data.trackingParams.busRoute}`);
    // const res2 = await pbt.get(`/busstop/${response.data.trackingParams.busStop}`);
    // response.data.trackingParams.busRoute = res1.data;
    // response.data.trackingParams.busStop = res2.data;
    dispatch({ type: "getUser", payload: response.data });
  } catch (err) {
    dispatch({ type: "add_error", payload: "Syncing failed" });
  }
};

export const { Context, Provider } = createDataContext(
  userReducer,
  {
    getUser,
    setSendLocation,
    signin,
    signout,
    signup,
    syncActive,
    setActive,
    syncTrackingDetails,
    setTrackingBusRoute,
    setTrackingBusStop,
    startTracking,
    stopTracking,
    checkForTrackedBus,
    setNotificationToken
  },
  {}
);
