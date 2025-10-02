const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const workSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true, index: true },
    mobile: {
      type: String,
      required: true,
    },
    currentJob: {
      type: String,
      required: true,
    },
    resume: {
      type: String,
      required: true,
    },
    profession: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Work", workSchema);
