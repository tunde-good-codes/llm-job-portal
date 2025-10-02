const mongoose = require("mongoose");

// Declare the Schema of the Mongo model
const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, ref:"User",
    required: true,
  },
  comment: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    required: true,
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
});

//Export the model
module.exports = mongoose.model("Review", reviewSchema);
