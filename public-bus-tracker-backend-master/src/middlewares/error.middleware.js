const fs = require("fs");
exports.errorMiddleware = (error, req, res, next) => {
  if (req.file) {
    //deletes the file uploaded if any error occurs in between
    fs.unlink(req.file.path, (err) => {
      console.log(err);
    });
  }
  if (res.headerSent) {
    return next(error);
  }
  res.status(error.code || 500);
  res.json({ message: error.message || "An unknown error occurred" });
};
