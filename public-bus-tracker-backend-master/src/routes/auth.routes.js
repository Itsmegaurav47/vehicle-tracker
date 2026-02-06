const express = require("express");
const {
  signin,
  signup,
  getUser,
  createAdmin,
  refreshToken,
} = require("../controllers/auth.controller");

const { trackingDetailsUpdate } = require("../controllers/user.controller");

const {
  verifySignUp: { checkDuplicateEmail, checkDuplicatePhone },
  authJwt: { isAdmin, verifyToken },
} = require("../middlewares/auth/auth");
const fileUpload = require("../middlewares/fileUpload");

const router = express.Router();

/* REQUIRES NO AUTHORIZATION AND AUTHENTICATION */
router.post("/signin", signin);
router.post(
  "/signup",
  fileUpload.single("image"),
  [checkDuplicateEmail, checkDuplicatePhone],
  signup
);
/* ---------------------------- */

/* REQUIRES AUTHENTICATION */
router.use(verifyToken);
router.get("/refresh", refreshToken);
router.get("/getUser", getUser);
/* ---------------------------- */

/* REQUIRES AUTHORIZATION === Admin*/
router.use(isAdmin);
router.post(
  "/createadmin",
  [checkDuplicateEmail, checkDuplicatePhone],
  createAdmin
);
/* ---------------------------- */

module.exports = router;
