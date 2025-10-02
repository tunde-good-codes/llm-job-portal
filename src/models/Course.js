const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const courseSchema = new mongoose.Schema(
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
    image: {
      type: String,
      default: "https://vetmarlborough.co.nz/wp-content/uploads/cat-facts.jpg",
    },
    description: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 5000,
    },
    price: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      required: true,
    },
    published: { type: Boolean, default: false },
    paid: { type: Boolean, default: false },

    totalHours: {
      type: String,
      default: 0,
    },

    enrolls: {
      type: String,
      default: 0,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    totalRatings: {
      type: Number,
      default: 0,
    },
    lessons: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Lesson", required: true },
    ],
    ratings: [
      {
        stars: Number,
        comment: String,
        postedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
