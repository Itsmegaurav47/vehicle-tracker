const fs = require("fs");

const User = require("../models/user.model");
const Bus = require("../models/bus.model");
const BusStop = require("../models/busStop.model");

const UserDetails = require("../models/userDetails.model");
const axios = require("axios");

const CustomError = require("../error/CustomError");
const { startSession } = require("mongoose");
const { ROLES } = require("../constants/Roles");
const { distance } = require("../helpers/distance");
const { use } = require("../routes/user.routes");

exports.getAllUsers = async (req, res, next) => {
  let allUsers;
  try {
    allUsers = await UserDetails.find().populate("user", "-password");
  } catch (error) {
    return next(new CustomError("Cannot get all service providers", 500));
  }
  res.json(allUsers.map((user) => user.toObject({ getters: true })));
};

const getSelectedBusAndBusStops = async (bus, busStop, next) => {
  let busSelected;

  try {
    busSelected = await Bus.findById(bus);
  } catch (error) {
    return next(new CustomError("Cannot find bus in tracking", 500));
  }

  if (!busSelected)
    return next(new CustomError("Cannot find bus,try again", 500));

  let busStopSelected;
  try {
    busStopSelected = await BusStop.findById(busStop);
  } catch (error) {
    return next(new CustomError("Cannot find bus Stop in tracking", 500));
  }

  if (!busStopSelected)
    return next(new CustomError("Cannot find bus stop,try again", 500));
  return { busSelected, busStopSelected };
};

exports.startTracking = async (req, res, next) => {
  const { busStop, bus, deviceToken } = req.body;

  const { busSelected, busStopSelected } = await getSelectedBusAndBusStops(
    bus,
    busStop,
    next
  );
  let user;

  try {
    user = await User.findById(req.userId, "-password");
  } catch (error) {
    return next(new CustomError("Can't get user,try again", 500));
  }

  user = user.toObject({ getters: true });

  const { role } = user;
  if (role === ROLES.NormalUser) {
    let updatedUser;
    try {
      updatedUser = await UserDetails.findOneAndUpdate(
        { user },
        {
          trackingParams: {
            active: true,
            bus: busSelected,
            busStop: busStopSelected,
            deviceToken,
          },
        },
        { new: true }
      );
    } catch (error) {
      return next(
        new CustomError(
          "Can't update user tracking details in start tracking!" +
            error.message,
          404
        )
      );
    }

    if (!updatedUser) return next(new CustomError("Cannot find user", 404));

    //check every 5 seconds
    if (updatedUser.trackingParams.deviceToken) {
      let interval = setInterval(async (updatedUser) => {
        //console.log(updatedUser)
        const {
          busSelected,
          busStopSelected,
        } = await getSelectedBusAndBusStops(
          updatedUser.trackingParams.bus,
          updatedUser.trackingParams.busStop,
          next
        );
        console.log(busSelected)
        if (!busSelected.active) {
          await axios.post(
            "https://exp.host/--/api/v2/push/send",
            {
              to: updatedUser.trackingParams.deviceToken,
              title: "Bus has gone inactive!",
              body:
                "Sorry! The bus you've been tracking has gone inactive suddenly!",
            },
            {
              headers: {
                host: "exp.host",
                accept: " application/json",
                "accept-encoding": " gzip, deflate",
                "content-type": "application/json",
              },
            }
          );
          updatedUser.trackingParams.active = false;
          updatedUser.trackingParams.bus = null;
          updatedUser.trackingParams.busStop = null;
          updatedUser.trackingParams.deviceToken = null;
          await updatedUser.save();
          clearInterval(interval);
          return;
        }
        const checkDistance = distance(
          busSelected.location.latitude,
          busSelected.location.longitude,
          busStopSelected.location.latitude,
          busStopSelected.location.longitude
        );
        console.log(checkDistance);
        if (checkDistance < 1.5) {
          await axios.post(
            "https://exp.host/--/api/v2/push/send",
            {
              to: updatedUser.trackingParams.deviceToken,
              title: "Bus is nearby to your stop",
              body:
                "Your bus is within 3.5 km. May arrive within 5-10 minutes. ",
            },
            {
              headers: {
                host: "exp.host",
                accept: " application/json",
                "accept-encoding": " gzip, deflate",
                "content-type": "application/json",
              },
            }
          );
          updatedUser.trackingParams.active = false;
          updatedUser.trackingParams.bus = null;
          updatedUser.trackingParams.busStop = null;
          updatedUser.trackingParams.deviceToken = null;
          await updatedUser.save();
          clearInterval(interval);
          return;
        }
      }, 5000,updatedUser);
    }
    res.json(updatedUser);
  } else {
    return next(new CustomError("Not normal user!", 404));
  }
};

exports.stopTracking = async (req, res, next) => {
  const { userId } = req;
  try {
    user = await UserDetails.findOne({ user: userId });
    user.trackingParams.active = false;
    user.trackingParams.bus = null;
    user.trackingParams.busStop = null;
    await user.save();
  } catch (error) {
    console.log(error);
    return next(
      new CustomError("Cannot stop tracking status trackingParams", 500)
    );
  }
  if (!user) return next(new CustomError("Cannot find user", 404));
  return res.json(user);
};

exports.checkForTrackedBus = async (req, res, next) => {
  const { userId } = req;
  try {
    user = await UserDetails.findOne({ user: userId });
  } catch (error) {
    return next(
      new CustomError("Cannot find user in check for tracked bus", 500)
    );
  }
  if (!user) return next(new CustomError("Cannot find user", 404));
  if (!user.trackingParams.active)
    return next(new CustomError("User is not in tracking mode", 404));

  const { busSelected, busStopSelected } = await getSelectedBusAndBusStops(
    user.trackingParams.bus,
    user.trackingParams.busStop,
    next
  );

  if (!busSelected.active) {
    user.trackingParams.active = false;
    user.trackingParams.bus = null;
    user.trackingParams.busStop = null;
    await user.save();
    return res.json({ message: "Bus has gone inactive suddenly" });
  }

  const checkDistance = distance(
    busSelected.location.latitude,
    busSelected.location.longitude,
    busStopSelected.location.latitude,
    busStopSelected.location.longitude
  );

  console.log(checkDistance);

  if (checkDistance < 3.5) {
    user.trackingParams.active = false;
    user.trackingParams.bus = null;
    user.trackingParams.busStop = null;
    user.trackingParams.deviceToken = null;
    await user.save();
    return res.json({ message: "Bus within 3.5 km.", sendNotification: true });
  } else {
    return res.json({
      message: "Bus not within 3.5 km.",
      sendNotification: false,
    });
  }
};

exports.deleteUserById = async (req, res, next) => {
  const { id } = req.params;
  let userToDelete;
  try {
    userToDelete = await User.findByIdAndRemove(id);
    userDetailsToDelete = await UserDetails.findOne({ user: userToDelete });
  } catch (error) {
    return next(new CustomError("Cannot find user,try again", 404));
  }

  try {
    const sess = await startSession();
    sess.startTransaction();
    await userToDelete.remove({ session: sess });
    await userDetailsToDelete.remove({ session: sess });
    await sess.commitTransaction();
  } catch (error) {
    return next(
      new CustomError("Cannot delete user,try again" + error.message, 404)
    );
  }

  //delete image
  fs.unlink(userDetailsToDelete.image, (err) => console.log(err));

  res.json({ message: "deleted user successfully" });
};
