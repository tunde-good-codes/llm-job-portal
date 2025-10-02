const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const tutorialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    slug: {
      type: String,
      unique: true,
      required: true,
    },
    image: {
      type: String,
      default: "https://vetmarlborough.co.nz/wp-content/uploads/cat-facts.jpg",
    },
    tutorialCategory: {
      type: String,
      required: true,
    },
    tutorialCategorySlug: {
      type: String,
      required: true,
    },
    topicName: {
      type: String,
      required: true,
    },
    content: { type: String, required: true },
    keywords: {
      type: [],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Tutorial", tutorialSchema);
