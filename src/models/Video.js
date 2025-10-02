const mongoose = require("mongoose");

// Declare the Schema of the Mongo model
const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  thumbnail: {
    type: String,
    default: "https://vetmarlborough.co.nz/wp-content/uploads/cat-facts.jpg",
  },
  description: {
    type: String,
    required: true,
  },
  video_url: {
    type: String,
    required: true,
  },
  keywords: {
    type: [],
    required: true,
  },
});

//Export the model
module.exports = mongoose.model("Video", videoSchema);
