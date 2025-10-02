const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const projectSchema = new mongoose.Schema(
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
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    image: [],
    techStack: [],
    links: [{ name: String, url: String }],

    author: { type: String, default: "Tunde Good Codes" },
    price: { type: Number, default: 0 },
    priceAfterDiscount: { type: Number, default: 0 },
    author: { type: String, default: "Tunde Good Codes" },
    keywords: [],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
