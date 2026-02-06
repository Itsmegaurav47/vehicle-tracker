const BusRoute = require("../models/busRoute.model");
const CustomError = require("../error/CustomError");
const BusStop = require("../models/busStop.model");
const { startSession } = require("mongoose");

exports.getAllBusRoutes = async (_, res, next) => {
  let allBusRoutes;
  try {
    allBusRoutes = await BusRoute.find().populate({
      path: "busStops.stop",
      select: "address name location",
    });
  } catch (error) {
    return next(new CustomError("Cannot get all routes", 500));
  }
  res.json(allBusRoutes.map((route) => route.toObject({ getters: true })));
};

exports.getBusRouteById = async (req, res, next) => {
  const { id } = req.params;
  let busRoute;
  try {
    busRoute = await BusRoute.findById(id);
  } catch (error) {
    return next(new CustomError("Cannot get busRoute", 500));
  }
  res.json(busRoute.toObject({ getters: true }));
};

exports.addBusRoute = async (req, res, next) => {
  const { name, coordinates } = req.body;
  let newBusRoute;

  newBusRoute = new BusRoute({
    name,
    coordinates,
    buses: [],
    busStops: [],
  });

  try {
    await newBusRoute.save();
  } catch (error) {
    console.log(error.message);
    return next(new CustomError("Can't add sub route,try again", 500));
  }
  res.json(newBusRoute);
};

exports.deleteBusRouteById = async (req, res, next) => {
  const { id } = req.params;
  let busRouteToDelete;
  try {
    busRouteToDelete = await BusRoute.findById(id).populate("busStops.stop");
  } catch (error) {
    return next(
      new CustomError("Cannot delete bus route" + error.message, 500)
    );
  }

  if (!busRouteToDelete)
    return next(new CustomError("Cannot find bus route,try again", 500));

  const busStopsInBusRouteToDelete = busRouteToDelete.busStops.map(
    (el) => el.stop
  );

  console.log(busStopsInBusRouteToDelete);

  try {
    const sess = await startSession();
    sess.startTransaction();
    for (i in busStopsInBusRouteToDelete) {
      busStopsInBusRouteToDelete[i].busRoutes.pull(busRouteToDelete);
      await busStopsInBusRouteToDelete[i].save({ session: sess });
    }
    await busRouteToDelete.remove();
    await sess.commitTransaction();
  } catch (error) {
    return next(
      new CustomError("Cannot delete bus route " + error.message, 500)
    );
  }
  res.json(busRouteToDelete);
};

exports.updateBusRouteById = async (req, res, next) => {}; //todo:later

exports.searchForBusRoutes = async (req, res, next) => {
  const { startStop, endStop } = req.body;

  if (startStop === endStop)
    return next(new CustomError("Can't search for same stops", 400));

  let busRoutes;
  try {
    start = await BusStop.findById(startStop);
    end = await BusStop.findById(endStop);
    busRoutes = await BusRoute.find({
      $and: [{ "busStops.stop": startStop }, { "busStops.stop": endStop }],
    }).populate({
      path: "buses",
      select: "location busOwner busNumber contact",
      populate: {
        path: "serviceProvider",
        select: "name",
      },
    }); //.populate("busStops");
  } catch (error) {
    return next(new CustomError("Cannot get all routes" + error.message, 500));
  }

  //simple logic ; returns all routes containing startStop and endStop inside it
  // const busRoutes = allBusRoutes.filter(
  //   (busRoute) =>
  //     busRoute.busStops.find((el) => el.name === startStop) &&
  //     busRoute.busStops.find((el) => el.name === endStop)
  // );

  //busRoutes.forEach((el) => el.depopulate("busStops")); //to get better object without populated busRoute
  console.log(busRoutes);
  res.json({ start, end, busRoutes });
};
