const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const RefreshToken = require("../models/RefreshToken");
const generateToken = async (id) => {
  const accessToken = jwt.sign(
    {
      // email: user.email,
      // mobile: user.mobile,
      // userId: user._id,

id    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  const refreshToken = crypto.randomBytes(40).toString("hex");

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await RefreshToken.create({
    refreshToken,
    user: id,
    expiresAt,
  });

  return { accessToken, refreshToken };
};


module.exports = generateToken;
