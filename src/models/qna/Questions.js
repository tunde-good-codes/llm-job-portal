const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    voteCount: {
      type: Number,
      default: 0,
    },
    upVotes: [
      {
        type: Number,
        createdAt: String,
      },
    ],
    downVotes: [
      {
        type: Number,
        createdAt: String,
      },
    ],
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);
