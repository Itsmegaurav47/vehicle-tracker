const express = require("express");

const {
  startTracking,
  deleteUserById,
  getAllUsers,
  stopTracking,
  checkForTrackedBus,
} = require("../controllers/user.controller");

const {
  authJwt: { verifyToken, isAdmin },
} = require("../middlewares/auth/auth");

const router = express.Router();

/* REQUIRES AUTHENTICATION */
router.use(verifyToken);
router.patch("/starttracking", startTracking);
router.get("/checkfortrackedbus", checkForTrackedBus);
router.patch("/stoptracking", stopTracking);
/* ---------------------------- */

/* REQUIRES AUTHORIZATION === Admin*/
router.use(isAdmin);
router.get("/", getAllUsers);
router.delete("/:id", deleteUserById);
/* ---------------------------- */

module.exports = router;
