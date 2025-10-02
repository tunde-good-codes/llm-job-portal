const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const newsletterSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
}, {timestamps:true});

module.exports = mongoose.model("Newsletter", newsletterSchema);
