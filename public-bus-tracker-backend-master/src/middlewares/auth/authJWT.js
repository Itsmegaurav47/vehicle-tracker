const jwt = require("jsonwebtoken");
const config = require("config");
const User = require("../../models/user.model");
const { ROLES } = require("../../constants/Roles");
const CustomError = require("../../error/CustomError");
const Bus = require("../../models/bus.model");

verifyToken = (req, res, next) => {
  /* SOMETIME BROWSER SENDS "OPTIONS" request*/
  if (req.method === "OPTIONS") {
    return next();
  }

  let token = req.headers.authorization; //'Bearer token'
  if (!token) {
    return res.status(403).send({ message: "No token provided!" });
  }

  token = token.split(" ")[1];

  jwt.verify(token, config.get("JWT_KEY"), (err, decoded) => {
    if (err) {
      return next(new CustomError("Not valid token! Unauthorized!", 401));
    }
    req.userId = decoded.id;
    next();
  });
};

isBusUser = async (req, res, next) => {
  let bus;
  const { userId } = req;
  try {
    bus = await Bus.findOne({ user: userId });
  } catch (error) {
    return next(new CustomError("Cannot find bus user", 500));
  }

  if (!bus) return next(new CustomError("Require BusUser Role!", 403));
  if (!bus.verified)
    return next(new CustomError("Bus hasn't been verified yet", 400));
  next();
};

isAdmin = async (req, res, next) => {
  let user;
  try {
    user = await User.findById(req.userId);
  } catch (error) {
    return next(new CustomError("Cannot find user", 500));
  }

  if (user.role === ROLES.Admin) {
    return next();
  }
  return next(new CustomError("Require Admin Role!", 403));
};

const authJwt = {
  verifyToken,
  isAdmin,
  isBusUser,
};
module.exports = authJwt;
