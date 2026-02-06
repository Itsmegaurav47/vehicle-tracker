const express = require("express");
const path = require("path");
const busRoute = require("./routes/bus.routes");
const { errorMiddleware } = require("./middlewares/error.middleware");
const { connectMongoose } = require("./mongoose/connectMongoose");
const serviceProviderRoute = require("./routes/serviceProvider.routes");
const busRouteRoute = require("./routes/busRoute.routes");
const busStopRoute = require("./routes/busStop.routes");
const userRoute = require("./routes/user.routes");
const cors = require("cors");
const authRoute = require("./routes/auth.routes");
const app = express();

app.use(cors());
app.use(express.json()); // parse requests of content-type - application/json
app.use(express.urlencoded({ extended: true })); // parse requests of content-type -  application/x-www-form-urlencoded

//to give access to images(or any static files)
app.use("/uploads/images", express.static(path.join("uploads", "images")));

//all end-points here
app.use("/api/bus", busRoute);
app.use("/api/serviceprovider", serviceProviderRoute);
app.use("/api/busroute", busRouteRoute);
app.use("/api/busstop", busStopRoute);
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
//catch all errors here
app.use(errorMiddleware);

connectMongoose(app);
