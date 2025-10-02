const passport = require("passport");
const express = require("express");
const generateToken = require("../config/jwtToken");
const User = require("../models/User");
const googleRouter = express.Router();

googleRouter.get("/login/success", async (req, res) => {
  if (req.user) {
    const findUser = await User.findOne({ email: req.user.email });
    res.status(200).json({
      success: true,
      message: "google user login successful",
      user: req.user,
      roles: findUser?.roles,
      token: generateToken(findUser?._id),
      from: "google",
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Not authenticated",
    });
  }
});

googleRouter.get("/login/failed", async (req, res) => {
  res.status(401).json({
    success: false,
    message: "failed to login",
  });
});

googleRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

googleRouter.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    successRedirect: "/login/success",
    failureRedirect: "/login/failed",
  })
);

googleRouter.get("/logout", async (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }
    res.redirect("/");
  });
});

module.exports = googleRouter;
