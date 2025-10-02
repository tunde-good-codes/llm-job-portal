const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const videoCategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("VideoCategory", videoCategorySchema);
