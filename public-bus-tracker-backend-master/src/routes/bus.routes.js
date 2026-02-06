const express = require("express");
const {
  getAllVerifiedBuses,
  getBusById,
  addBus,
  deleteBusById,
  updateBusById,
  getAllActiveBusesByServiceProviderId,
  getAllActiveBusesByBusRouteId,
  getAllUnverifiedBuses,
  verifyABus,
  toggleActive,
  getAllActiveBuses,
  getAllBusesByServiceProviderId,
  getAllBusesByBusRouteId,
  makeAllBusActive,
} = require("../controllers/bus.controller");
const {
  busInputValidators,
  locationValidators,
} = require("../middlewares/validators/busInput.validator");

const fileUpload = require("../middlewares/fileUpload");
const {
  verifySignUp: { checkDuplicateEmail, checkDuplicatePhone },
  authJwt: { isAdmin, verifyToken, isBusUser },
} = require("../middlewares/auth/auth");

const router = express.Router();

//got confused with :id so written here
router.get("/unverified", [verifyToken, isAdmin], getAllUnverifiedBuses);

/* REQUIRES NO AUTHORIZATION AND AUTHENTICATION */
router.get("/", getAllVerifiedBuses);
router.get("/temp", makeAllBusActive);
router.get("/active", getAllActiveBuses);
router.get("/:id", getBusById);
router.post(
  "/",
  fileUpload.single("image"),
  busInputValidators,
  [checkDuplicateEmail, checkDuplicatePhone],
  addBus
);
router.get("/active/serviceprovider/:id", getAllActiveBusesByServiceProviderId);
router.get("/serviceprovider/:id", getAllBusesByServiceProviderId);
router.get("/active/busroute/:id", getAllActiveBusesByBusRouteId);
router.get("/busroute/:id", getAllBusesByBusRouteId);
/* ---------------------------- */

/* REQUIRES AUTHENTICATION */
router.use(verifyToken);
//isBusUser filters verified buses only
router.patch("/updatelocation", [isBusUser, locationValidators], updateBusById);
router.patch("/toggleactive", [isBusUser], toggleActive);
/* ---------------------------- */

/* REQUIRES AUTHORIZATION === Admin*/
router.use(isAdmin);
router.patch("/updatelocation/:id", locationValidators, updateBusById);
router.post("/verify/:id", verifyABus);
router.delete("/:id", deleteBusById);
/* ---------------------------- */

module.exports = router;
