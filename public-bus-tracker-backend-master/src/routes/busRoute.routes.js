const express = require("express");
const {
  getAllBusRoutes,
  getBusRouteById,
  addBusRoute,
  deleteBusRouteById,
  updateBusRouteById,
  searchForBusRoutes,
} = require("../controllers/busRoute.controller");
const authJwt = require("../middlewares/auth/authJWT");

const router = express.Router();
/* REQUIRES NO AUTHORIZATION AND AUTHENTICATION */
router.get("/", getAllBusRoutes);
//search routes
router.post("/search", searchForBusRoutes);
router.get("/:id", getBusRouteById);
/* ---------------------------- */

/* REQUIRES AUTHENTICATION AND AUTHORIZATION===Admin*/
router.use(authJwt.verifyToken);
router.use(authJwt.isAdmin);
router.post("/", addBusRoute);
router.delete("/:id", deleteBusRouteById);
router.patch("/:id", updateBusRouteById);
/* ---------------------------- */
module.exports = router;
