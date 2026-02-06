import { createDataContext } from "./createDataContext";
import pbt from "../components/api/pbt";

const reducer = (state, action) => {
  switch (action.type) {
    case "getAllBusRoutes":
      return { ...state, allBusRoutes: action.payload };
    case "getBusByBusRoute":
      return { ...state, busesForBusRoute: action.payload };

    case "loading":
      return { ...state, isLoadingInBusRoute: true };
    case "loaded":
      return { ...state, isLoadingInBusRoute: false };
    default:
      return state;
  }
};

const getAllBusRoutes = (dispatch) => async () => {
  dispatch({ type: "loading" });
  try {
    const response = await pbt.get("/busroute");
    dispatch({ type: "getAllBusRoutes", payload: response.data });
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const addBusRoute = (dispatch) => async (values) => {
  dispatch({ type: "loading" });
  const { name, coordinates } = values;
  try {
    await pbt.post("/busroute", {
      name,
      coordinates,
    });
    await getAllBusRoutes(dispatch)();
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

const deleteBusRoute = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    await pbt.delete(`/busroute/${id}`);
    await getAllBusRoutes(dispatch)();
  } catch (err) {
    console.log(err);
  }
  dispatch({ type: "loaded" });
};

const updateBusStopsForBusRoute = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    await pbt.post(`/busstop/busroute/${id}`);
    await getAllBusRoutes(dispatch)();
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

export const {
  Context: BusRouteContext,
  Provider: BusRouteProvider,
} = createDataContext(
  reducer,
  {
    getAllBusRoutes,
    addBusRoute,
    updateBusStopsForBusRoute,
    deleteBusRoute,
  },
  {
    allBusRoutes: null,
    isLoadingInBusRoute: false,
  }
);
