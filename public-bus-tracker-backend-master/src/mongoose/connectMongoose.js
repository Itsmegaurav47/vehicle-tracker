const mongoose = require("mongoose");
const config = require("config");

const PORT = process.env.PORT;
const Mongodb_username = config.get("Mongodb.Username");
const Mongodb_password = config.get("Mongodb.Password");
const Mongodb_dbname = config.get("Mongodb.DBName");

exports.connectMongoose = (app) => {
  mongoose
    .connect(
      `mongodb+srv://${Mongodb_username}:${Mongodb_password}@vidly.firos.azure.mongodb.net/${Mongodb_dbname}?retryWrites=true&w=majority`,
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        useFindAndModify: false,
        useCreateIndex: true,
      }
    )
    .then(() => {
      app.listen(PORT, () => {
        console.log(`listening on port ${PORT}`);
      });
    })
    .catch((err) => console.log(err));
};
