const { Schema, model, Types } = require("mongoose");
const { ROLES } = require("../constants/Roles");

const userSchema = new Schema({
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, minlength: 5, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    default: ROLES.NormalUser,
    required: true,
    enum: Object.values(ROLES),
  },
});

userSchema.index({ email: 1, phone: 1 }, { unique: true });

const User = model("User", userSchema);

module.exports = User;
