const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const sessionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    timeSlot: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "Requested",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Session", sessionSchema);
