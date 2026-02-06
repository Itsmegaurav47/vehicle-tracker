const User = require("../../models/user.model");

checkDuplicatePhone = (req, res, next) => {
  User.findOne({
    phone: req.body.phone,
  }).exec((err, user) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }

    if (user) {
      res.status(400).send({ message: "Phone number is already in use!" });
      return;
    }
    next();
  });
};

checkDuplicateEmail = (req, res, next) => {
  User.findOne({
    email: req.body.email,
  }).exec((err, user) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }

    if (user) {
      res.status(400).send({ message: "Email address is already in use!" });
      return;
    }
    next();
  });
};

const verifySignUp = {
  checkDuplicateEmail,
  checkDuplicatePhone,
};

module.exports = verifySignUp;
