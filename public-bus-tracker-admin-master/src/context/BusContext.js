import { createDataContext } from "./createDataContext";
import pbt from "../components/api/pbt";

const reducer = (state, action) => {
  switch (action.type) {
    case "getBusByServiceProvider":
      return { ...state, busesForServiceProvider: action.payload };
    case "getAllVerifiedBuses":
      return { ...state, allVerifiedBuses: action.payload };
    case "getAllActiveBuses":
      return { ...state, activeBuses: action.payload };
    case "getAllUnverifiedBuses":
      return { ...state, allUnverifiedBuses: action.payload };
    case "getBusById":
      return { ...state, busById: action.payload };
    case "getBusByBusRoute":
      return { ...state, busesForBusRoute: action.payload };
    /* REMOVE THIS AFTER DEMO */
    case "getCoordinatesForDemo":
      return { ...state, coordinatesForDemo: action.payload };
    /*---------------------- */
    case "loading":
      return { ...state, isLoadingInBus: true };
    case "loaded":
      return { ...state, isLoadingInBus: false };
    default:
      return state;
  }
};
const getBusByServiceProvider = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/bus/serviceprovider/${id}`);
    dispatch({ type: "getBusByServiceProvider", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const getAllVerifiedBuses = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/bus`);
    dispatch({ type: "getAllVerifiedBuses", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const getAllActiveBuses = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/bus/active`);
    dispatch({ type: "getAllActiveBuses", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const getBusById = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/bus/${id}`);
    dispatch({ type: "getBusById", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const getAllUnverifiedBuses = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/bus/unverified`);
    dispatch({ type: "getAllUnverifiedBuses", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const deleteBus = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    await pbt.delete(`/bus/${id}`);
    await getAllVerifiedBuses(dispatch)();
    await getAllUnverifiedBuses(dispatch)();
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const verifyBus = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    await pbt.post(`/bus/verify/${id}`);
    await getAllVerifiedBuses(dispatch)();
    await getAllUnverifiedBuses(dispatch)();
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const addBus = (dispatch) => async (values, image) => {
  dispatch({ type: "loading" });

  const {
    busNumber,
    serviceProvider,
    busRoute,
    longitude,
    latitude,
    busOwner,
    phone,
    email,
    password,
  } = values;

  const formData = new FormData();
  formData.append("busNumber", busNumber);
  formData.append("serviceProvider", serviceProvider);
  formData.append("busRoute", busRoute);
  formData.append("longitude", longitude);
  formData.append("latitude", latitude);
  formData.append("busOwner", busOwner);
  formData.append("phone", phone);
  formData.append("email", email);
  formData.append("password", password);
  formData.append("image", image);
  try {
    const response = await pbt.post("/bus", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    const { token, refreshToken } = response.data;
    dispatch({ type: "loaded" });
    localStorage.setItem("token", token);
    localStorage.setItem("refreshToken", refreshToken);
  } catch (err) {
    console.log(err);
  }
};

const getBusByBusRoute = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/bus/busroute/${id}`);
    dispatch({ type: "getBusByBusRoute", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const editBusLocationById = (dispatch) => async (
  id,
  { latitude, longitude }
) => {
  dispatch({ type: "loading" });
  try {
    await pbt.patch(`/bus/updatelocation/${id}`, { latitude, longitude });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const editBusLocation = (dispatch) => async ({ latitude, longitude }) => {
  dispatch({ type: "loading" });
  try {
    await pbt.patch(`/bus/updatelocation`, { latitude, longitude });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const toggleActive = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    await pbt.patch(`/bus/toggleactive`);
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

/* REMOVE THIS AFTER DEMO */
const getCoordinatesForDemo = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/busroute/${id}`);
    dispatch({
      type: "getCoordinatesForDemo",
      payload: response.data.coordinates.map((el) => {
        return { latitude: el.latitude, longitude: el.longitude };
      }),
    });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

/* ------------------------ */

export const { Context: BusContext, Provider: BusProvider } = createDataContext(
  reducer,
  {
    getBusByServiceProvider,
    getAllVerifiedBuses,
    getAllActiveBuses,
    getAllUnverifiedBuses,
    getBusById,
    verifyBus,
    addBus,
    getBusByBusRoute,
    deleteBus,
    editBusLocation,
    editBusLocationById,
    toggleActive,
    /* REMOVE THIS AFTER DEMO */
    getCoordinatesForDemo,
    /* -------------------- */
  },
  {
    busesForServiceProvider: null,
    allVerifiedBuses: null,
    allUnverifiedBuses: null,
    activeBuses: null,
    busById: null,
    busesForBusRoute: null,
    /* REMOVE THIS AFTER DEMO */
    coordinatesForDemo: null,
    /* --------------------- */
    isLoadingInBus: false,
  }
);
