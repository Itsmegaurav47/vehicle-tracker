const express = require("express");
const {
  getAllBusStops,
  getAllBusStopsByBusRouteId,
  deleteBusStopById,
  updateBusStopById,
  addBusStopsUsingPlacesApi,
  addBusStopManually,
  updateBusStopsForBusRoute,
} = require("../controllers/busStop.controller");
const authJwt = require("../middlewares/auth/authJWT");
const router = express.Router();

/* REQUIRES NO AUTHORIZATION AND AUTHENTICATION */
router.get("/", getAllBusStops);
router.get("/busroute/:id", getAllBusStopsByBusRouteId);
/* ---------------------------- */

/* REQUIRES AUTHENTICATION AND AUTHORIZATION===Admin*/
router.use(authJwt.verifyToken);
router.use(authJwt.isAdmin);
router.post("/useapi", addBusStopsUsingPlacesApi);
router.post("/busroute/:id", updateBusStopsForBusRoute);
router.post("/manual", addBusStopManually);
router.delete("/:id", deleteBusStopById);
router.patch("/:id", updateBusStopById);
/* ---------------------------- */

module.exports = router;
