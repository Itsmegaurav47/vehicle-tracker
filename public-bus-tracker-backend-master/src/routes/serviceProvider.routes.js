const express = require("express");
const {
  getAllServiceProviders,
  getServiceProviderById,
  addServiceProvider,
  deleteServiceProviderById,
  updateServiceProviderById,
} = require("../controllers/serviceProvider.controller");
const { authJwt } = require("../middlewares/auth/auth");

const router = express.Router();

/* REQUIRES NO AUTHENTICATION AND AUTHORIZATION*/
router.get("/", getAllServiceProviders);
router.get("/:id", getServiceProviderById);
/* ---------------------------- */

/* REQUIRES AUTHENTICATION AND AUTHORIZATION===Admin*/
router.use(authJwt.verifyToken);
router.use(authJwt.isAdmin);
router.post("/", addServiceProvider);
router.delete("/:id", deleteServiceProviderById);
router.patch("/:id", updateServiceProviderById);
/* ---------------------------- */
module.exports = router;
