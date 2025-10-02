const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    user_image: {
      type: String,
      default: "https://vetmarlborough.co.nz/wp-content/uploads/cat-facts.jpg",
    },
    email: { type: String, required: true, unique: true, index: true },
    mobile: {
      type: String,
      required: function () {
        return !this.googleId;
      }, // Required only for non-Google users
      unique: true,
      sparse: true, // Allows multiple null values
    },
    password: {
      type: String,
      required: function () {
        return !this.googleId;
      }, // Required only for non-Google users
    },
    profession: { type: String, required: true },
    roles: { type: String, default: "user" },
    cart: { type: Array, default: [] },
    isBlocked: { type: Boolean, default: false },

    // Google OAuth fields
    googleId: {
      type: String,
      unique: true,
      sparse: true, // Allows multiple null values for non-Google users
    },
    isGoogleUser: { type: Boolean, default: false },

    passwordChangedAt: { type: Date },
    passwordResetToken: { type: String },
    passwordResetExpiresAt: { type: Date },
    stripeSeller: {},
    stripeSession: {},
    stripeAccountId: { type: String },
    courses: [],
  },
  { timestamps: true }
);

// Only hash password if it's modified and exists (for non-Google users)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  // For Google users without password, return false
  if (this.isGoogleUser && !this.password) return false;
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.createPasswordResetToken = async function () {
  // Don't allow password reset for Google users
  if (this.isGoogleUser) {
    throw new Error("Google users cannot reset password this way");
  }

  const resetToken = crypto.randomBytes(48).toString("hex");
  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  this.passwordResetExpiresAt = Date.now() + 30 * 60 * 1000;
  return resetToken;
};

module.exports = mongoose.model("User", userSchema);
