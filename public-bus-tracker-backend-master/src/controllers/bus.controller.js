const CustomError = require("../error/CustomError");
const {
  validateInput,
} = require("../middlewares/validators/busInput.validator");
const Bus = require("../models/bus.model");
const ServiceProvider = require("../models/serviceProvider.model");
const BusRoute = require("../models/busRoute.model");
const fs = require("fs");
const { startSession } = require("mongoose");
const { createUser } = require("./auth.controller");
const { ROLES } = require("../constants/Roles");

exports.makeAllBusActive = async (req, res, next) => {
  try {
    await Bus.updateMany({ active: true });
  } catch (error) {
    return next(new CustomError("Can't get bus", 500));
  }
  res.json({ message: "verified and made active" });
};

exports.getBusById = async (req, res, next) => {
  const { id } = req.params;

  let bus;
  try {
    bus = await Bus.findById(id)
      .populate("serviceProvider")
      .populate("busRoute", "name")
      .populate("user", "email phone");
  } catch (error) {
    return next(new CustomError("Can't get bus", 500));
  }
  res.json(bus.toObject({ getters: true }));
};

exports.getAllVerifiedBuses = async (req, res, next) => {
  let buses;
  try {
    buses = await Bus.find({ verified: true })
      .populate("serviceProvider")
      .populate("busRoute", "name")
      .populate("user", "email phone");
  } catch (error) {
    return next(new CustomError("Can't get all buses", 500));
  }
  res.json(buses.map((bus) => bus.toObject({ getters: true })));
};

exports.getAllUnverifiedBuses = async (req, res, next) => {
  let buses;
  try {
    buses = await Bus.find({ verified: false })
      .populate("serviceProvider")
      .populate("busRoute", "name")
      .populate("user", "email phone");
  } catch (error) {
    return next(new CustomError("Can't get all unverified buses", 500));
  }
  res.json(buses.map((bus) => bus.toObject({ getters: true })));
};

exports.getAllActiveBuses = async (_, res, next) => {
  let buses;
  try {
    buses = await Bus.find({ verified: true, active: true })
      .populate("serviceProvider")
      .populate("busRoute", "name")
      .populate("user", "email phone");
  } catch (error) {
    return next(
      new CustomError("Can't get all unverified buses" + error.message, 500)
    );
  }
  res.json(buses.map((bus) => bus.toObject({ getters: true })));
};

exports.verifyABus = async (req, res, next) => {
  const { id } = req.params;
  let busToVerify;
  try {
    busToVerify = await Bus.findById(id);
  } catch (error) {
    return next(new CustomError("Can't find Bus to verify", 500));
  }

  if (busToVerify.verified)
    return res.json({ message: "Bus Already verified" });

  let serviceProviderInDB;
  try {
    serviceProviderInDB = await ServiceProvider.findById(
      busToVerify.serviceProvider
    );
  } catch (error) {
    return next(new CustomError("Can't add bus,try again", 500));
  }

  if (!serviceProviderInDB)
    return next(new CustomError("Can't find the service provider", 500));

  let busRouteInDB;
  try {
    busRouteInDB = await BusRoute.findById(busToVerify.busRoute);
  } catch (error) {
    return next(new CustomError("Can't add bus ,try again", 500));
  }
  if (!busRouteInDB)
    return next(new CustomError("Can't find the bus route registered", 500));

  busToVerify.verified = true;

  try {
    session = await startSession();
    session.startTransaction();
    await busToVerify.save({ session });
    serviceProviderInDB.buses.push(busToVerify); //add bus in service provider collection
    await serviceProviderInDB.save({ session });
    busRouteInDB.buses.push(busToVerify); //add bus in route collection
    await busRouteInDB.save({ session });
    await session.commitTransaction();
    session.endSession();
  } catch (err) {
    await session.abortTransaction();
    return next(new CustomError("Can't add bus,try again", 500));
  }
  res.json({ message: "Verified Bus Successfully" });
};

exports.getAllActiveBusesByServiceProviderId = async (req, res, next) => {
  const { id } = req.params;
  let buses;
  try {
    buses = await Bus.find({
      serviceProvider: id,
      verified: true,
      active: true,
    })
      .populate("user", "email phone")
      .populate("busRoute", "name");
  } catch (error) {
    return next(new HttpError(`Fetching buses failed`, 500));
  }

  res.json(buses.map((bus) => bus.toObject({ getters: true })));
};

exports.getAllActiveBusesByBusRouteId = async (req, res, next) => {
  const { id } = req.params;
  let buses;
  try {
    buses = await Bus.find({ busRoute: id, verified: true, active: true })
      .populate("serviceProvider", "name")
      .populate("user", "email phone");
  } catch (error) {
    return next(new HttpError(`Fetching buses failed`, 500));
  }
  res.json(buses.map((bus) => bus.toObject({ getters: true })));
};
exports.getAllBusesByServiceProviderId = async (req, res, next) => {
  const { id } = req.params;
  let buses;
  try {
    buses = await Bus.find({ serviceProvider: id, verified: true })
      .populate("user", "email phone")
      .populate("busRoute", "name");
  } catch (error) {
    return next(new HttpError(`Fetching buses failed`, 500));
  }

  res.json(buses.map((bus) => bus.toObject({ getters: true })));
};

exports.getAllBusesByBusRouteId = async (req, res, next) => {
  const { id } = req.params;
  let buses;
  try {
    buses = await Bus.find({ busRoute: id, verified: true })
      .populate("serviceProvider", "name")
      .populate("user", "email phone");
  } catch (error) {
    return next(new HttpError(`Fetching buses failed`, 500));
  }
  res.json(buses.map((bus) => bus.toObject({ getters: true })));
};

exports.addBus = async (req, res, next) => {
  const error = validateInput(req);
  if (error) return next(error);

  const {
    busNumber,
    serviceProvider,
    busRoute,
    latitude,
    longitude,
    busOwner,
    phone,
    email,
    password,
  } = req.body;

  let userInfo;

  try {
    userInfo = await createUser(email, phone, password, ROLES.BusUser, next);
  } catch (error) {
    return next(new CustomError("Can't create bus user,try again", 500));
  }

  const { userId } = userInfo;

  const newBus = new Bus({
    busNumber,
    serviceProvider,
    busRoute,
    location: { latitude, longitude },
    busOwner,
    image: req.file.path,
    user: userId,
  });

  try {
    await newBus.save();
  } catch (error) {
    return next(new CustomError("Can't add bus,try again", 500));
  }

  res.json(userInfo);
};

exports.deleteBusById = async (req, res, next) => {
  const { id } = req.params;
  let busToDelete; //, userToDelete;
  try {
    busToDelete = await Bus.findById(id).populate("serviceProvider busRoute"); //populates data at service provider field & busRoute field
  } catch (error) {
    console.log(error);
    return next(new CustomError("Cannot delete bus,try again", 500));
  }

  if (!busToDelete)
    return next(new CustomError("Cannot find bus,try again", 404));

  const imagePath = busToDelete.image;

  // try {
  //   userToDelete = await User.findById(busToDelete.user);
  // } catch (error) {
  //   return next(new CustomError("Cannot delete bus,try again", 404));
  // }

  try {
    const sess = await startSession();
    sess.startTransaction();
    await busToDelete.remove({ session: sess });
    // await userToDelete.remove({ session: sess });
    busToDelete.serviceProvider.buses.pull(busToDelete); //kadaa
    await busToDelete.serviceProvider.save({ session: sess });
    busToDelete.busRoute.buses.pull(busToDelete); //kadaa
    await busToDelete.busRoute.save({ session: sess });
    await sess.commitTransaction();
  } catch (error) {
    return next(new CustomError("Cannot delete bus ", 500));
  }
  //delete image from the file
  fs.unlink(imagePath, (err) => console.log(err));
  res.json({ message: "Deleted successfully" });
};

exports.toggleActive = async (req, res, next) => {
  const { userId } = req;
  try {
    bus = await Bus.findOne({ user: userId });
    bus.active = !bus.active;
    await bus.save();
  } catch (error) {
    console.log(error);
    return next(new CustomError("Cannot toggle active status", 500));
  }
  if (!bus) return next(new CustomError("Cannot find bus", 404));
  res.json(bus);
};

//location update for now
exports.updateBusById = async (req, res, next) => {
  const error = validateInput(req);
  if (error) return next(error);

  const {
    userId,
    body: { latitude, longitude },
    params: { id },
  } = req;

  let bus;
  if (id) {
    //ADMIN UPDATE
    try {
      bus = await Bus.findByIdAndUpdate(
        id,
        {
          location: { latitude, longitude },
        },
        { new: true }
      );
    } catch (error) {
      return next(new CustomError("Cannot update bus", 500));
    }
  } else {
    //BUSOWNER UPDATE
    try {
      bus = await Bus.findOneAndUpdate(
        { user: userId },
        {
          location: { latitude, longitude },
        },
        { new: true }
      );
    } catch (error) {
      return next(new CustomError("Cannot update bus", 404));
    }
  }
  if (!bus) return next(new CustomError("Cannot find bus", 404));
  res.json(bus);
};
