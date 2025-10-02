const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const documentationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    doc_image: {
      type: String,
      default: "https://vetmarlborough.co.nz/wp-content/uploads/cat-facts.jpg",
    },
    author: {
      type: String,
      required: true,
    },
    type: {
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

module.exports = mongoose.model("Documentation", documentationSchema);
