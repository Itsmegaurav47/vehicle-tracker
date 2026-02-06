const ServiceProvider = require("../models/serviceProvider.model");
const CustomError = require("../error/CustomError");

exports.getAllServiceProviders = async (req, res, next) => {
  let allServiceProviders;
  try {
    allServiceProviders = await ServiceProvider.find();
  } catch (error) {
    return next(new CustomError("Cannot get all service providers", 500));
  }
  res.json(allServiceProviders.map((sp) => sp.toObject({ getters: true })));
};

exports.getServiceProviderById = async (req, res, next) => {
  const { id } = req.params;
  let serviceProvider;
  try {
    serviceProvider = await ServiceProvider.findById(id);
  } catch (error) {
    return next(new CustomError("Cannot get service provider", 500));
  }
  res.json(serviceProvider.toObject({ getters: true }));
};

exports.addServiceProvider = async (req, res, next) => {
  const { name, contact } = req.body;
  let newServiceProvider;
  try {
    newServiceProvider = new ServiceProvider({
      name,
      contact,
      buses: [],
    });
    await newServiceProvider.save();
  } catch (error) {
    return next(new CustomError("Cannot add service provider", 500));
  }
  res.json(newServiceProvider.toObject({ getters: true }));
};

exports.deleteServiceProviderById = async (req, res, next) => {
  const { id } = req.params;
  let serviceProviderToDelete;

  try {
    serviceProviderToDelete = await ServiceProvider.findById(id);
  } catch (error) {
    console.log(error);
    return next(new CustomError("Cannot find service provider,try again", 500));
  }

  try {
    await serviceProviderToDelete.remove();
  } catch (error) {
    console.log(error.message);
    return next(
      new CustomError("Cannot delete service provider" + error.message, 500)
    );
  }
  res.json({ message: "deleted service provider successfully" });
};

exports.updateServiceProviderById = async (req, res, next) => {}; //todo:later
