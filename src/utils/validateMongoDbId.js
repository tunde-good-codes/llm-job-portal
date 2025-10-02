const mongoose = require("mongoose");

const validateMongoDbId = (id) => {
  const isValid = mongoose.Types.ObjectId(id);
  if (!isValid) {
    throw new Error("this is not valid");
  }
};


module.exports = validateMongoDbId