const BusStop = require("../models/busStop.model");
const CustomError = require("../error/CustomError");
const BusRoute = require("../models/busRoute.model");
const { getStopsFromPlacesApi } = require("../api/placesAPI");

const { startSession } = require("mongoose");

exports.getAllBusStops = async (_, res, next) => {
  let busStops;
  try {
    busStops = await BusStop.find();
  } catch (error) {
    return next(new CustomError("Can't get all busStops", 500));
  }
  res.json(busStops.map((busStop) => busStop.toObject({ getters: true })));
};

exports.getAllBusStopsByBusRouteId = async (req, res, next) => {
  const { id } = req.params;
  let busStops;
  try {
    busStops = await BusStop.find({ busRoutes: id });
  } catch (error) {
    return next(new CustomError("Can't get all busStops for the route", 500));
  }
  res.json(busStops.map((busStop) => busStop.toObject({ getters: true })));
};

const saveBusStop = async (name, location, address) => {
  //check if already exists in database or not
  const isStopInDB = await BusStop.findOne({ location });
  //only save if that is not in db
  let newStop;
  if (!isStopInDB) {
    newStop = new BusStop({ name, location, address, busRoutes: [] });
    try {
      await newStop.save();
    } catch (error) {
      return next(new CustomError("Can't add stop,try again", 500));
    }
  } else {
    console.log("----------- Already in database ---------");
    console.log(isStopInDB);
  }
  return newStop;
};

exports.addBusStopsUsingPlacesApi = async (req, res, next) => {
  const { latitude, longitude, radius } = req.body;
  const stopsFromApi = await getStopsFromPlacesApi(latitude, longitude, radius);
  stopsFromApi.forEach(async (stop) => {
    const { name, location, address } = stop;
    //check if already exists in database or not
    try {
      await saveBusStop(name, location, address);
    } catch (error) {
      return next(new CustomError("Can't add stop,try again", 500));
    }
  });
  res.json(stopsFromApi);
};

exports.addBusStopManually = async (req, res, next) => {
  const { name, location, address } = req.body;
  //check if already exists in database or not
  let newStop;
  try {
    newStop = await saveBusStop(name, location, address);
  } catch (error) {
    return next(new CustomError("Can't add stop,try again", 500));
  }
  res.json(newStop.toObject({ getters: true }));
};

exports.updateBusStopsForBusRoute = async (req, res, next) => {
  const { id } = req.params;
  console.log(id);
  let busRouteToUpdate;
  let allBusStops;
  try {
    busRouteToUpdate = await BusRoute.findById(id);
    allBusStops = await BusStop.find();
  } catch (error) {
    return next(new CustomError("Can't update bus route,try again", 500));
  }

  let busStopsInBusRoute = new Set();
  busRouteToUpdate.busStops = [];

  if (allBusStops && busRouteToUpdate) {
    busRouteToUpdate.coordinates.forEach((busRouteLocation) => {
      allBusStops.forEach((busStop) => {
        const [x1, y1] = [
          busRouteLocation.latitude,
          busRouteLocation.longitude,
        ];
        const [x2, y2] = [
          busStop.location.latitude,
          busStop.location.longitude,
        ];
        const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
        if (dist < 0.001) {
          busStopsInBusRoute.add(busStop);
        }
      });
    });

    console.log("computation finished");

    try {
      const sess = await startSession();
      sess.startTransaction();
      [...busStopsInBusRoute].forEach(async (busStop, index) => {
        if (busStop.busRoutes.indexOf(busRouteToUpdate.id) === -1) {
          console.log(busStop.name + " added to " + busRouteToUpdate.name);
          busStop.busRoutes.push(busRouteToUpdate);
          await busStop.save({ session: sess });
        } else {
          console.log(busStop.name + " already in " + busRouteToUpdate.name);
        }

        if (busRouteToUpdate.busStops.indexOf(busStop.id) === -1) {
          console.log(busRouteToUpdate.name + " added to " + busStop.name);
          busRouteToUpdate.busStops.push({ stop: busStop, rank: index + 1 });
        } else {
          console.log(busRouteToUpdate.name + " already in " + busStop.name);
        }
      });
      await new Promise((resolve) => setTimeout(resolve, 5000)); //session doesnot appear to be find so
      await busRouteToUpdate.save({ session: sess });
      await sess.commitTransaction();
    } catch (error) {
      await sess.abortTransaction();
      return next(
        new CustomError("Can't update bus route,try again" + error.message, 500)
      );
    }
  }
  console.log(busRouteToUpdate.busStops);
  res.json({ message: "Updated successfully" });
};

exports.deleteBusStopById = async (req, res, next) => {
  const { id } = req.params;
  let busStopToDelete;
  try {
    busStopToDelete = await BusStop.findById(id).populate("busRoutes");
  } catch (error) {
    return next(new CustomError("Can't delete stop,try again", 500));
  }

  if (!busStopToDelete)
    return next(new CustomError("Can't find stop,try again", 500));

  const busRoutesInBusStopToDelete = busStopToDelete.busRoutes;

  try {
    const sess = await startSession();
    sess.startTransaction();
    for (i in busRoutesInBusStopToDelete) {
      busRoutesInBusStopToDelete[i].busStops.pull(busStopToDelete);
      await busRoutesInBusStopToDelete[i].save({ session: sess });
    }
    await busStopToDelete.remove({ session: sess });
    await sess.commitTransaction();
  } catch (error) {
    return next(
      new CustomError("Can't delete stop,try again " + error.message, 500)
    );
  }

  return res.json(busStopToDelete.toObject());
};

exports.updateBusStopById = async (req, res, next) => {};
