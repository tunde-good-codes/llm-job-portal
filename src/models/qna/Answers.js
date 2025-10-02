const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const answerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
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
  },
  { timestamps: true }
);

module.exports = mongoose.model("Answer", answerSchema);
