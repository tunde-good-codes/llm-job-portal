const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const projectCategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true, unique:true
    }, slug: {
      type: String,
      required: true
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ProjectCategory", projectCategorySchema);
