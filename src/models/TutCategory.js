const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const tutorialCategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    image: {
      type: String,
      default: "https://vetmarlborough.co.nz/wp-content/uploads/cat-facts.jpg",
      
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TutorialCategory", tutorialCategorySchema);
