import { createDataContext } from "./createDataContext";
import pbt from "../components/api/pbt";

const reducer = (state, action) => {
  switch (action.type) {
    case "getAllBusStops":
      return { ...state, allBusStops: action.payload };
    case "getBusStopsByBusRoute":
      return {
        ...state,
        busStopsForBusRoute: action.payload,
      };
    case "loading":
      return { ...state, isLoadingInBusStop: true };
    case "loaded":
      return { ...state, isLoadingInBusStop: false };
    default:
      return state;
  }
};

const getAllBusStops = (dispatch) => async () => {
  dispatch({ type: "loading" });

  try {
    const response = await pbt.get("/busstop");
    dispatch({ type: "getAllBusStops", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const addBusStopsUsingApi = (dispatch) => async ({
  latitude,
  longitude,
  radius,
}) => {
  dispatch({ type: "loading" });
  try {
    await pbt.post("/busstop/useapi", { latitude, longitude, radius });
    await getAllBusStops(dispatch)();
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const addBusStopManually = (dispatch) => async ({
  name,
  location,
  address,
}) => {
  dispatch({ type: "loading" });
  try {
    await pbt.post("/busstop/manual", { name, location, address });
    await getAllBusStops(dispatch)();
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const getBusStopsByBusRoute = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get(`/busstop/busroute/${id}`);
    dispatch({ type: "getBusStopsByBusRoute", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

export const {
  Context: BusStopContext,
  Provider: BusStopProvider,
} = createDataContext(
  reducer,
  {
    getAllBusStops,
    addBusStopsUsingApi,
    addBusStopManually,
    getBusStopsByBusRoute,
  },
  {
    allBusStops: null,
    busStopsForBusRoute: null,
    isLoadingInBusStop: false,
  }
);
