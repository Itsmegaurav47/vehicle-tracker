//Model for a bus

const { Schema, model, Types } = require("mongoose");

const busSchema = new Schema({
  busNumber: { type: String, required: true, minlength: 5, unique: true },
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
  },
  busOwner: { type: String, required: true, minlength: 5 },
  image: { type: String, required: true }, //only path is to be stored in database

  //Every bus has one service provider
  serviceProvider: {
    type: Types.ObjectId,
    required: true,
    ref: "ServiceProvider",
  },

  //Every bus has one route
  busRoute: {
    type: Types.ObjectId,
    required: true,
    ref: "BusRoute",
  },
  //Every bus has a user id
  user: { type: Types.ObjectId, required: true, ref: "User" },
  active: { type: Boolean, required: true, default: false },
  verified: { type: Boolean, required: true, default: false },
});

//bus deletion middleware implemented in controller
busSchema.pre("remove", async function () {
  let busToDelete = this;
  await busToDelete.model("User").findByIdAndRemove(busToDelete.user);
});

module.exports = model("Bus", busSchema);
