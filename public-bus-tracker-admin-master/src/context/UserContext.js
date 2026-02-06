import { createDataContext } from "./createDataContext";
import pbt from "../components/api/pbt";

const reducer = (state, action) => {
  switch (action.type) {
    case "getAllUsers":
      return { ...state, allUsers: action.payload };
    case "checkForTrackedBus":
      return { ...state, trackInfo: action.payload };
    case "loading":
      return { ...state, isLoadingInUser: true };
    case "loaded":
      return { ...state, isLoadingInUser: false };
    default:
      return state;
  }
};

const getAllUsers = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get("/user");
    dispatch({ type: "getAllUsers", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const deleteUser = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    await pbt.delete(`/user/${id}`);
    getAllUsers(dispatch)();
  } catch (err) {
    console.log(err);
  }
  dispatch({ type: "loaded" });
};

const startTracking = (dispatch) => async (bus, busStop) => {
  dispatch({ type: "loading" });
  try {
    console.log("started tracking");
    await pbt.patch(`/user/starttracking`, {
      bus,
      busStop,
    });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};
const stopTracking = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    await pbt.patch(`/user/stoptracking`);
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};
const checkForTrackedBus = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/user/checkfortrackedbus`);
    dispatch({ type: "checkForTrackedBus", payload: response.data });
    setTimeout(
      () => dispatch({ type: "checkForTrackedBus", payload: null }),
      5000
    );
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

export const {
  Context: UserContext,
  Provider: UserProvider,
} = createDataContext(
  reducer,
  { getAllUsers, startTracking, deleteUser, stopTracking, checkForTrackedBus },
  { allUsers: null, trackInfo: null, isLoadingInUser: false }
);
