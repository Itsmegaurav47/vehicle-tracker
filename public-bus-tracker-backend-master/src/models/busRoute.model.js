//Model for bus routes
const { Schema, model, Types } = require("mongoose");

const busRouteSchema = new Schema({
  name: { type: String, required: true },
  coordinates: {
    type: [{ latitude: Number, longitude: Number }],
    required: true,
    _id: false,
  },

  //Every bus route has different busstops in order
  busStops: [
    {
      stop: { type: Types.ObjectId, required: true, ref: "BusStop" },
      rank: Number,
      _id: false,
    },
  ],
  //Every bus route has different buses in order
  buses: [{ type: Types.ObjectId, required: true, ref: "Bus" }],
});

busRouteSchema.pre("remove", async function () {
  let busRoute = this;

  let busesToDelete = await busRoute
    .model("Bus")
    .find({ busRoute: busRoute._id }, { multi: true });

  busesToDelete.forEach(async (bus) => {
    //delete image from the file
    let busToDelete = await Bus.findById(bus._id);
    fs.unlink(busToDelete.image, (err) => console.log(err));
    await busToDelete.remove();
  });
});

module.exports = model("BusRoute", busRouteSchema);
