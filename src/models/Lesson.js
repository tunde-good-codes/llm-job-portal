const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      minLength: 3,
      maxLength: 350,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
      required: true,
    },
    video: {
      type: String,
    },
    free_preview: { type: Boolean, default: false },

    content: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lesson", lessonSchema);
