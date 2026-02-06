const config = require("config");
var jwt = require("jsonwebtoken");
var bcrypt = require("bcryptjs");
const User = require("../models/user.model");
const Bus = require("../models/bus.model");
const CustomError = require("../error/CustomError");
const { ROLES } = require("../constants/Roles");
const UserDetails = require("../models/userDetails.model");

const JWT_KEY = config.get("JWT_KEY");
const JWT_EXPIRE_TIME = parseInt(config.get("JWT_EXPIRE_TIME"));
const JWT_REFRESH_EXPIRE_TIME = parseInt(config.get("JWT_REFRESH_EXPIRE_TIME"));

const generateToken = (id, generateRefresh = true) => {
  const token = jwt.sign({ id }, JWT_KEY, {
    expiresIn: JWT_EXPIRE_TIME,
  });
  if (generateRefresh) {
    const refreshToken = jwt.sign({ id }, JWT_KEY, {
      expiresIn: JWT_REFRESH_EXPIRE_TIME,
    });
    return { token, refreshToken };
  }
  return { token };
};

const createUser = async (email, phone, password, role, next) => {
  let user = new User({
    email,
    phone,
    password: bcrypt.hashSync(password, 8),
    role,
  });

  try {
    await user.save();
  } catch (error) {
    console.log(error);
    return next(new CustomError("Cannot create user" + err, 500));
  }

  try {
    user = await User.findOne({ email });
  } catch (error) {
    return next(new CustomError("Cannot create user" + error.message, 500));
  }

  const tokens = generateToken(user._id);
  return { userId: user._id, ...tokens };
};

exports.refreshToken = (req, res, next) => {
  const { userId } = req;
  const token = generateToken(userId, false);
  res.json(token);
};

exports.createAdmin = async (req, res, next) => {
  const { email, phone, password } = req.body;

  let userInfo;

  try {
    userInfo = await createUser(email, phone, password, ROLES.Admin, next);
  } catch (error) {
    return next(
      new CustomError("Can't create admin,try again " + error.message, 500)
    );
  }

  res.json(userInfo);
};

exports.signup = async (req, res, next) => {
  const { firstName, lastName, phone, email, password } = req.body;

  let userInfo;

  try {
    userInfo = await createUser(email, phone, password, ROLES.NormalUser, next);
  } catch (error) {
    return next(new CustomError("Can't create bus user,try again", 500));
  }

  const { userId } = userInfo;

  const newUserDetails = new UserDetails({
    firstName,
    lastName,
    image: req.file.path,
    user: userId,
  });

  try {
    await newUserDetails.save();
  } catch (error) {
    return next(new CustomError("Can't add bus,try again", 500));
  }

  res.json(userInfo);
};

exports.getUser = async (req, res, next) => {
  let user;
  try {
    user = await User.findById(req.userId, "-password");
  } catch (error) {
    return next(new CustomError("Can't get user,try again", 500));
  }
  user = user.toObject({ getters: true });
  const { role } = user;
  if (role === ROLES.NormalUser) {
    try {
      const normaluser = await UserDetails.findOne({
        user: user._id,
      })
        .populate({
          path: "trackingParams.busRoute",
          populate: {
            path: "busStops.stop",
            select: "name location",
          },
        })
        .populate("trackingParams.busStop");

      return res.json({ ...user, ...normaluser.toObject({ getters: true }) });
    } catch (error) {
      return next(new CustomError("Can't find user!", 404));
    }
  } else if (role === ROLES.BusUser) {
    try {
      const bus = await Bus.findOne({ user: user._id })
        .populate("serviceProvider")
        .populate("busRoute", "name");
      return res.json({ ...user, ...bus.toObject({ getters: true }) });
    } catch (error) {
      return next(new CustomError("Cannot find bus during signin", 404));
    }
  } else if (role === ROLES.Admin) {
    return res.json(user);
  } else {
    return next(new CustomError("Can't get user!", 404));
  }
};

exports.signin = async (req, res, next) => {
  const { emailorphone, password } = req.body;
  let user;
  try {
    user = await User.findOne({
      $or: [{ email: emailorphone }, { phone: emailorphone }],
    });
  } catch (error) {
    return next(new CustomError("Cannot signin" + error.message, 500));
  }

  if (!user)
    return next(new CustomError("Email or phone not registered.", 404));

  var passwordIsValid = bcrypt.compareSync(password, user.password);

  if (!passwordIsValid) {
    return next(new CustomError("Invalid Password!", 401));
  }

  const tokens = generateToken(user._id);

  res.json(tokens);
};

exports.createUser = createUser;
