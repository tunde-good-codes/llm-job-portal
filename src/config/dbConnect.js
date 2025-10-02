const mongoose = require("mongoose");
const logger = require("../utils/logger");

const connectDB = async () => {

    mongoose
      .connect(process.env.MONGO_URI)
      .then(() => {
        logger.info("connected to database");
      })
      .catch((e) => {
        logger.error("connection error : Mongodb " + e.message);
      })
  }


module.exports = connectDB;
