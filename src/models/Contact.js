const mongoose = require("mongoose");

// Declare the Schema of the Mongo model
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  mobile: {
    type: String,
    required: true,
  },
  comment: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  profession: {
    type: String,
    required: true,
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
  status: {
    type: Boolean,
    default: "Submitted",
  },
});

//Export the model
module.exports = mongoose.model("Contact", contactSchema);
