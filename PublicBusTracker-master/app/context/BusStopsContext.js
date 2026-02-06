import createDataContext from "./createDataContext";
import PBTapi from "../api/client";

const busStopsReducer = (state, action) => {
  switch (action.type) {
    case "get_stops":
      return {...state,busStops:action.payload};
    case "getBusStopsByBusRoute":
      return {
        ...state,
        busStopsForBusRoute: action.payload,
      };
    default:
      return state;
  }
};

const getBusStops = (dispatch) => async () => {
  try {
    const response = await PBTapi.get("/busstop");
    dispatch({ type: "get_stops", payload: response.data });
  } catch (error) {
    console.log("Error getting bus stops", error);
  }
};

const getBusStopsByBusRoute = (dispatch) => async (id) => {
  dispatch({ type: "loading" });
  try {
    const response = await PBTapi.get(`/busstop/busroute/${id}`);
    dispatch({ type: "getBusStopsByBusRoute", payload: response.data });
    return response.data;
  } catch (err) {
    console.log(err);
  }

  dispatch({ type: "loaded" });
};

export const { Context, Provider } = createDataContext(
  busStopsReducer,
  { getBusStops, getBusStopsByBusRoute },
  {busStops:[],busStopsForBusRoute:[]}
);
