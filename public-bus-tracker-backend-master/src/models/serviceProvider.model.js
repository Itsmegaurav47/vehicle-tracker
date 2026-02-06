//Model for service Providers(eg. Nepal Yatayat)
const fs = require("fs");

const { Schema, Types, model } = require("mongoose");
const Bus = require("./bus.model");

const serviceProviderSchema = new Schema({
  name: { type: String, required: true, unique: true },
  contact: { type: String, required: true },
  //Every service provider has different buses
  buses: [{ type: Types.ObjectId, required: true, ref: "Bus" }],
});

serviceProviderSchema.pre("remove", async function () {
  let serviceProvider = this;

  let busesToDelete = await serviceProvider
    .model("Bus")
    .find({ serviceProvider: serviceProvider.id }, { multi: true });

  busesToDelete.forEach(async (bus) => {
    //delete image from the file
    let busToDelete = await Bus.findById(bus._id);
    fs.unlink(busToDelete.image, (err) => console.log(err));
    await busToDelete.remove();
  });
});

module.exports = model("ServiceProvider", serviceProviderSchema);
