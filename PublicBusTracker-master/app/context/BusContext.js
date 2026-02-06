import createDataContext from "./createDataContext";
import PBTapi from "../api/client";
import PBTapi2 from "../api/PBTapi"

const busReducer = (state, action) => {
  switch (action.type) {
    case "get_buses_by_spid":
      return action.payload;
    case "get_all_buses":
      return action.payload;
    case "get_bus_by_id":
      return [action.payload]
    case "get_bus_by_route_id":
      return action.payload;
    case "remove_bus":
      return [];
    default:
      return state;
  }
};

const getBusBySPId = (dispatch) => async (spid) => {
  try {
    const response = spid==="0"?await PBTapi.get(`/bus/active`):(spid==="Sajha"? await PBTapi2.get('/active_buses'):await PBTapi.get(`/bus/active/serviceprovider/${spid}`));
    if(response.ok) dispatch({ type: "get_buses_by_spid", payload: response.data });
  } catch (error) {
    console.log("Error getting bus by SPID", error);
  }
};

const getAllBus = (dispatch) => async () => {
  try {
    const response = await PBTapi.get(`/bus/active`);
    dispatch({ type: "get_all_buses", payload: response.data });
  } catch (error) {
    console.log("Error getting all buses", error);
  }
};

const getBusById = (dispatch) => async (id) => {
  try {
    const response = await PBTapi.get(`/bus/${id}`);
    dispatch({ type: "get_bus_by_id", payload: response.data });
    return response.data;
  } catch (error) {
    console.log("Error getting bus by ID", error);
  }
};

const getBusByRouteId = (dispatch) => async (id) => {
  try {
    const response = await PBTapi.get(`/bus/active/busroute/${id}`);
    dispatch({ type: "get_bus_by_route_id", payload: response.data });
  } catch (error) {
    console.log("Error getting bus by routeID", error);
  }
};

const removeBus = (dispatch) => () => {
  dispatch({ type: "remove_bus" });
};

export const { Context, Provider } = createDataContext(
  busReducer,
  { getBusBySPId, getBusById, getBusByRouteId, removeBus, getAllBus },
  []
);
