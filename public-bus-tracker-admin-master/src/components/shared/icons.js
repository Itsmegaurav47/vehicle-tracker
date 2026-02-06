import L from "leaflet";
import bus from "../../assests/bus.png";
import myBus from "../../assests/mybus.png";

import busStop from "../../assests/bus-stop.png";
import startPoint from "../../assests/start.png";
import endPoint from "../../assests/end.png";

export const busStopIcon = new L.Icon({
  iconUrl: busStop,
  iconSize: [8, 8],
});

export const busIcon = new L.Icon({
  iconUrl: bus,
  iconSize: [30, 15],
});

export const myBusIcon = new L.Icon({
  iconUrl: myBus,
  iconSize: [30, 15],
});

export const startPointIcon = new L.Icon({
  iconUrl: startPoint,
  iconSize: [18, 25],
});
export const endPointIcon = new L.Icon({
  iconUrl: endPoint,
  iconSize: [15, 20],
});
