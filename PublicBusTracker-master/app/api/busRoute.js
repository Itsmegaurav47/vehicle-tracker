import client from "./client";

const endpoint1 = "/busroute";
const endpoint2 = "/busstop/busroute/";

const getBusRoutes = () => client.get(endpoint1);
const getBusStopsByRouteID = (routeID) => client.get(`${endpoint2}${routeID}`);

export default {
  getBusRoutes,
  getBusStopsByRouteID
};
