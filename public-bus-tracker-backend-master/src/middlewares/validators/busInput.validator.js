const { body, validationResult } = require("express-validator");
const CustomError = require("../../error/CustomError");

exports.busInputValidators = [
  body("busNumber").isLength({ min: 5 }),
  body("busOwner").isLength({ min: 5 }),
  body("phone").isLength({ min: 5 }),
  body("email").isLength({ min: 5 }),
  body("password").isLength({ min: 5 }),
  body("latitude").not().isEmpty(),
  body("longitude").not().isEmpty(),
];

exports.locationValidators = [
  body("latitude").not().isEmpty(),
  body("longitude").not().isEmpty(),
];

exports.validateInput = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorField = [];
    console.log(errors.array());
    errors.array().forEach((el) => errorField.push(el.param));
    return new CustomError("Invalid value for " + errorField, 422);
  }
};
