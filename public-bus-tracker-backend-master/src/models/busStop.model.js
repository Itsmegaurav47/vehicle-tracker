//Model for a busstop
const { Schema, model, Types } = require("mongoose");

const busStopSchema = new Schema({
  name: { type: String, required: true },
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
  },
  address: { type: String },
  //Every stop can be a part of different bus routes
  busRoutes: [{ type: Types.ObjectId, required: true, ref: "BusRoute" }],
});

module.exports = model("BusStop", busStopSchema);
