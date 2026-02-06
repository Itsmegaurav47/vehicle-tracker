//Model for a User Details

const { Schema, model, Types } = require("mongoose");

const userDetailsSchema = new Schema({
  firstName: { type: String, required: true, minlength: 2 },
  lastName: { type: String, required: true, minlength: 2 },
  image: { type: String, required: true }, //only path is to be stored in database
  //Every User Details has a user id
  user: { type: Types.ObjectId, required: true, ref: "User" },
  //Used for tracking mode
  trackingParams: {
    active: { type: Boolean, required: true, default: false },
    bus: { type: Types.ObjectId, default: null, ref: "Bus" },
    busStop: { type: Types.ObjectId, default: null, ref: "BusStop" },
    deviceToken: { type: String, default: null },
    _id: false,
  },
});

module.exports = model("UserDetails", userDetailsSchema);
