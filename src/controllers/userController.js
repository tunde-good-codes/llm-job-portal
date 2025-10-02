const generateToken = require("../config/jwtToken");
const {
  successResponse,
  errorResponse,
  internalServerError,
} = require("../middleware/response");
const User = require("../models/User");
const logger = require("../utils/logger");
const jwt = require("jsonwebtoken");
const {
  validateUserRegistration,
  validateLogin,
} = require("../utils/validation");
const uniqid = require("uniqid");
const sendEmail = require("./emailController");
const crypto = require("crypto");
const CartModel = require("../models/CartModel");
const Product = require("../models/Product");
const CouponModel = require("../models/CouponModel");
const OrderModel = require("../models/OrderModel");
const { updateOne } = require("../models/RefreshToken");
const validateMongoDbId = require("../utils/validateMongoDbId");
const { text } = require("stream/consumers");

const registerUser = async (req, res) => {
  logger.info("registering user");

  try {
    const { error } = validateUserRegistration(req.body);
    if (error) {
      logger.info("validation error: " + error.details[0].message);
      return errorResponse(
        res,
        400,
        "validation error: " + error.details[0].message
      );
    }

    const { firstName, lastName, mobile, email, password, profession, roles } =
      req.body;

    let user = await User.findOne({
      email,
    });
    if (user) {
      logger.info("user already exist with this email or mobile: " + email);
      return res.status(400).json({
        success: false,
        message: "user already exist with this email: " + email,
      });
    }
    user = new User({
      firstName,
      lastName,
      email,
      mobile,
      password,
      profession,
      roles,
    });

    await user.save();

    return successResponse(res, 201, "successfully registered! ", user);
  } catch (e) {
    return internalServerError(res, e);
  }
};

//user login
const loginUser = async (req, res) => {
  try {
    logger.info("logging user hit");

    const { error } = validateLogin(req.body);
    if (error) {
      logger.info("validation error: ", error.details[0].message);
      return errorResponse(
        res,
        400,
        "validation error: ",
        error.details[0].message
      );
    }

    const { email, password } = req.body;

    //check for email
    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(
        res,
        400,
        `this email: ${email} does not exist on the database `
      );
    }

    //check for password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return errorResponse(res, 400, `wrong password for this user ${email}`);
    }

    // generate tokens
    const { accessToken, refreshToken } = await generateToken(user?._id);

    await user.save();

    // set refresh token as httpOnly cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true, // frontend JS cannot access
      secure: process.env.NODE_ENV === "production", // only over https in prod
      sameSite: "strict", // CSRF protection
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    });

    // return user + access token (frontend stores accessToken)
    return successResponse(res, 200, "successfully login", {
      user,
      accessToken,
      refreshToken,
    });
  } catch (e) {
    return internalServerError(res, e);
  }
};

const getAllUsers = async (req, res) => {
  try {
    logger.info("getting all user");

    const users = await User.find().select("-password");
    if (users.length === 0) {
      return errorResponse(res, 404, "no user found in the database");
    }
    let totalUser = users.length;

    return successResponse(res, 200, "users fetched!", { totalUser, users });
  } catch (e) {
    return errorResponse(res, 500, "internal server error", e.message);
  }
};

const updateAUser = async (req, res) => {
  logger.info("updating a user");
  try {
    const { firstName, lastName, email, mobile, role, profession } = req.body;
    const { _id } = req.user;
    const updateUser = await User.findByIdAndUpdate(
      _id,
      { firstName, lastName, email, role, mobile, profession },
      { new: true, runValidators: true }
    ).select("-password");
    if (!updateUser) {
      logger.info("cant find user with this id");
      return errorResponse(res, 400, "cant find user with this id");
    }
    return successResponse(res, 200, "user updated correctly", updateUser);
  } catch (e) {
    return errorResponse(res, 400, "internal server error: " + e.message);
  }
};

const getAUserAndDelete = async (req, res) => {
  logger.info("deleting a user");
  const { id } = req.params;
  try {
    const user = await User.findByIdAndDelete(id).select("-password");
    if (!user) {
      logger.info("no user with this id to delete!");
      return errorResponse(res, 400, "no user with this id to delete: " + id);
    }
    return successResponse(res, 200, "user deleted!", user);
  } catch (e) {
    return errorResponse(res, 500, "internal server error " + e.message);
  }
};

const getAUser = async (req, res) => {
  // console.log(req.user);

  logger.info("getting a user");
  const { id } = req.params;
  try {
    const user = await User.findById(id).select("-password");
    if (!user) {
      logger.info("no user with this id!");
      return errorResponse(res, 400, "no user with this id: " + id);
    }
    return successResponse(res, 200, "user fetched", user);
  } catch (e) {
    return errorResponse(res, 500, "internal server error " + e.message);
  }
};

const blockUser = async (req, res) => {
  logger.info("blocking user");
  try {
    const { id } = req.params;
    const blockedUser = await User.findByIdAndUpdate(
      id,
      { isBlocked: true },
      { new: true }
    );

    if (!blockedUser) {
      return errorResponse(res, 400, "no user blocked");
    }

    return successResponse(res, 200, "user blocked", blockedUser);
  } catch (e) {
    return errorResponse(res, 500, "internal server error");
  }
};
const unblockUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userBlocked = await User.findByIdAndUpdate(
      id,
      { isBlocked: false },
      { new: true }
    );
    if (!userBlocked) {
      return errorResponse(res, 400, "error blocking user");
    }
    return successResponse(res, 200, "user blocked", userBlocked);
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};

const changeUserPassword = async (req, res) => {
  logger.info("changing user password");

  try {
    const { password } = req.body;
    const { _id } = req.user;
    if (!password) {
      return errorResponse(res, 400, "enter new password to update");
    }

    const user = await User.findById(_id);
    if (!user) {
      return errorResponse(res, 400, "no user found!");
    }

    user.password = password;

    await user.save();

    return successResponse(res, 200, "password changed");
  } catch (e) {
    return internalServerError(res, e);
  }
};


const forgotPasswordToken = async (req, res) => {
  logger.info("forgot password token");

  try {
    const { email } = req.body;
    if (!email) {
      return errorResponse(res, 400, "kindly provide an email");
    }

    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, 400, "no user found with this email");
    }

    const token = await user.createPasswordResetToken();
    await user.save(); // await because we are changing some values in user model
    if (!token) {
      return errorResponse(res, 400, "no token found!");
    }
    const resetUrl = `Hello ${email}, Kindly follow this link to reset your password. The links expires in 15 minutes. <br/> click the link below <a href='http://localhost:4000/api/auth/reset-password/${token}'>password reset link</a>`;

    data = {
      to: email,
      subject: "Forgot Password Link",
      html: resetUrl,
      text: `Hey ${user?.firstName} ${user?.lastName}`
    };

    sendEmail(data);

    return successResponse(
      res,
      200,
      "forgot password reset email sent successfully",
      token
    );
  } catch (e) {
    return errorResponse(res, 400, "internal server error: " + e.message);
  }
};

const resetPassword = async (req, res) => {
  logger.info("resetting password!");
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!token || !password) {
      return errorResponse(res, 400, "token or password not provided");
    }
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpiresAt: { $gt: Date.now() }, // to check if the token hasn't expired
    });

    if (!user) {
      return errorResponse(res, 400, "token probably expired try again later");
    }
    user.password = password;
    user.passwordResetToken = undefined;
    user.passwordResetExpiresAt = undefined;
    await user.save();

    return successResponse(res, 400, "password reset successfully", token);
  } catch (e) {}
};

const loginAdminUser = async (req, res) => {
  try {
    logger.info("logging admin user hit");

    const { error } = validateLogin(req.body);
    if (error) {
      logger.info("validation error: ", error.details[0].message);
      return errorResponse(
        res,
        400,
        "validation error: ",
        error.details[0].message
      );
    }

    const { email, password } = req.body;

    //check for email
    const adminUser = await User.findOne({ email });

    if (adminUser.roles !== "admin") {
      return errorResponse(res, 400, "unauthorized. login as an admin");
    }
    if (!adminUser) {
      return errorResponse(
        res,
        400,
        `this email: ${email} does not exist on the database `
      );
    }

    //check for password
    const isPasswordValid = await adminUser.comparePassword(password);
    if (!isPasswordValid) {
      return errorResponse(
        res,
        400,
        `wrong password for this adminUser ${email}`
      );
    }

    // generate tokens
    const { accessToken, refreshToken } = await generateToken(adminUser);

    // save refresh token in DB
    adminUser.refreshToken = refreshToken;
    await adminUser.save();

    // set refresh token as httpOnly cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true, // frontend JS cannot access
      secure: process.env.NODE_ENV === "production", // only over https in prod
      sameSite: "strict", // CSRF protection
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    });

    // return adminUser + access token (frontend stores accessToken)
    return successResponse(res, 200, "successfully login", {
      adminUser,
      accessToken,
      refreshToken,
    });
  } catch (e) {
    return errorResponse(
      res,
      400,
      "internal server error: sign-in: " + e.message
    );
  }
};

// //refresh token
const refreshTokenUser = async (req, res) => {
  logger.info("Refresh token endpoint hit...");
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      logger.warn("Refresh token missing");
      return res.status(400).json({
        success: false,
        message: "Refresh token missing",
      });
    }

    const storedToken = await RefreshToken.findOne({ token: refreshToken });

    if (!storedToken) {
      logger.warn("Invalid refresh token provided");
      return res.status(400).json({
        success: false,
        message: "Invalid refresh token",
      });
    }

    if (!storedToken || storedToken.expiresAt < new Date()) {
      logger.warn("Invalid or expired refresh token");

      return res.status(401).json({
        success: false,
        message: `Invalid or expired refresh token`,
      });
    }

    const user = await User.findById(storedToken.user);

    if (!user) {
      logger.warn("User not found");

      return res.status(401).json({
        success: false,
        message: `User not found`,
      });
    }

    const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
      await generateTokens(user);

    //delete the old refresh token
    await RefreshToken.deleteOne({ _id: storedToken._id });

    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (e) {
    logger.info("Refresh token error occured", e);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const handleRefreshToken = async (req, res) => {
  try {
    const cookies = req.cookies;
    if (!cookies?.refreshToken) {
      return errorResponse(res, 400, "No refresh token in cookie");
    }

    const refreshToken = cookies.refreshToken;
    const user = await User.findOne({ refreshToken });
    if (!user) {
      return errorResponse(res, 400, "No user found with this refresh token");
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

    if (user._id.toString() !== decoded.userId) {
      return errorResponse(res, 400, "Refresh token mismatched with user");
    }

    // Generate a new access token (not refresh token)
    const { accessToken } = await generateToken(user);

    return successResponse(res, 200, "Token refreshed", { accessToken });
  } catch (e) {
    console.error("Refresh error:", e.message);
    return errorResponse(res, 401, "Invalid or expired refresh token");
  }
};

//logout

// const logoutUser = async (req, res) => {
//   logger.info("Logout endpoint hit...");
//   try {
//     const { refreshToken } = req.body;
//     if (!refreshToken) {
//       logger.warn("Refresh token missing");
//       return res.status(400).json({
//         success: false,
//         message: "Refresh token missing",
//       });
//     }

//     const storedToken = await RefreshToken.findOneAndDelete({
//       token: refreshToken,
//     });
//     if (!storedToken) {
//       logger.warn("Invalid refresh token provided");
//       return res.status(400).json({
//         success: false,
//         message: "Invalid refresh token",
//       });
//     }
//     logger.info("Refresh token deleted for logout");

//     res.json({
//       success: true,
//       message: "Logged out successfully!",
//     });
//   } catch (e) {
//     logger.info("Error while logging out", e);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };
const logOutHandle = async (req, res) => {
  try {
    const cookies = req.cookies;
    if (!cookies?.refreshToken) {
      return errorResponse(res, 400, "No refresh token in cookies!");
    }

    const refreshToken = cookies.refreshToken;

    // Find user with this refreshToken
    const user = await User.findOne({ refreshToken });
    if (!user) {
      // Clear cookie even if user not found (cleanup)
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      return res.sendStatus(204); // No content
    }

    // Remove refreshToken from user in DB
    user.refreshToken = "";
    await user.save();

    // Clear cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.sendStatus(204); // No content
  } catch (e) {
    return errorResponse(res, 500, "Logout failed", e.message);
  }
};


const getWishlist = async (req, res) => {
  logger.info("log to get wishlist");

  try {
    const { _id } = req.user;

    const wishlist = await User.findById(_id).populate("wishlist");
    if (!wishlist) {
      return errorResponse(res, 400, "not found wishlist");
    }
    return successResponse(res, 200, "found wishlists: ", wishlist);
  } catch (e) {
    return errorResponse(res, 500, "internal server error: ", e.message);
  }
};

const saveAddress = async (req, res) => {
  try {
    const { _id } = req.user;
    const getUser = await User.findByIdAndUpdate(
      _id,
      {
        address: req.body.address,
      },
      { new: true }
    );

    res.json(getUser);
  } catch (e) {
    return errorResponse(res, 500, "internal server error");
  }
};
const userCart = async (req, res) => {
  try {
    const cart = req.body; // Array of products to add
    const { _id } = req.user; // Current user

    let products = []; // Array to store cart items

    const user = await User.findById(_id);

    // Delete existing cart if user has one
    const existingCart = await CartModel.findOne({ cartBy: user._id });
    if (existingCart) {
      await existingCart.deleteOne();
    }

    // Process each product in the cart
    for (let i = 0; i < cart.length; i++) {
      let cartItem = {};

      // FIXED: Use current index [i] instead of always [1]
      cartItem.product = cart[i]._id; // Product ID
      cartItem.color = cart[i].color; // Selected color
      cartItem.count = cart[i].count; // Quantity

      // Get current price from database
      let product = await Product.findById(cart[i]._id).select("price").exec();
      cartItem.price = product.price;

      products.push(cartItem);
    }

    // Calculate total price
    let cartTotal = 0;
    for (let i = 0; i < products.length; i++) {
      cartTotal += products[i].price * products[i].count;
    }

    // Save new cart
    const newCart = await new CartModel({
      products,
      cartTotal,
      cartBy: user._id,
    }).save();

    res.json({ newCart });
  } catch (error) {
    console.error("Cart error:", error);
    res.status(500).json({ error: "Failed to update cart" });
  }
};

const getUserCart = (req, res) => {
  try {
    const { _id } = req.user;

    const cart = CartModel.findOne({
      cartBy: _id,
    }).populate("products.populate");

    res.json({ cart });
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};

const emptyCart = async (req, res) => {
  const { _id } = req.user;
  try {
    const user = await User.findOne(_id);
    const cart = await CartModel.findOneAndDelete({ cartBy: user?._id });
    res.json({
      cart,
    });
  } catch (e) {
    return errorResponse(res, 500, "internal error");
  }
};

const applyCoupon = async (req, res) => {
  const { coupon } = req.body;
  const { _id } = req.user;
  const validCoupon = await CouponModel.findOne({
    name: coupon,
  });

  if (!validCoupon) {
    return errorResponse(res, 400, "no valid coupon");
  }

  const user = await User.findOne({ _id });
  const { products, cartTotal } = await CartModel.findOne({
    cartBy: user?._id,
  }).populate("products.product");

  const totalAfterDiscount = (
    cartTotal -
    (cartTotal * validCoupon.discount) / 100
  ).toFixed(2);

  await CartModel.findOneAndUpdate(
    {
      cartBy: user?._id,
    },
    { totalAfterDiscount },
    { new: true }
  );

  res.json(totalAfterDiscount);
};

const createOrder = async (req, res) => {
  const { COD, couponApplied } = req.body;
  const { _id } = req.user;

  try {
    if (!COD) {
      return errorResponse(res, 400, "cod not found!");
    }
    const user = await User.findById(_id);
    const userCart = await CartModel.findOne({ cartBy: user?._id });
    let finalAmount = 0;
    if (couponApplied && userCart.totalAfterDiscount) {
      finalAmount = userCart.totalAfterDiscount * 100;
    } else {
      finalAmount = userCart.cartTotal * 100;
    }
    let newOrder = await new OrderModel({
      products: userCart.products,
      paymentIntent: {
        id: uniqid(),
        method: "COD",
        amount: finalAmount,
        status: "Cash on Delivery",
        created: Date.now(),
        currency: "usd",
      },
      orderBy: user._id,
      orderStatus: "cash on delivery",
    }).save();

    let update = userCart.products.map((item) => {
      return {
        updateOne: {
          filter: { _id: item.product._id },
          update: { $inc: { quantity: item.count, sold: +item.count } },
        },
      };
    });

    const updated = await Product.bulkWrite(update, {});
    res.json({ message: "success" });
  } catch (e) {
    return errorResponse(res, 500, "internal server error");
  }
};

const getOrders = async (req, res) => {
  try {
    const { _id } = req.user;

    const orders = await OrderModel.findOne({
      orderBy: _id,
    })
      .populate("products.product")
      .exec();
    if (!orders) {
      return errorResponse(res, 400, "no order for this user");
    }
    res.json(orders);
  } catch (e) {
    return errorResponse(res, 500, "internal server error");
  }
};

const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  try {
    const updateOrderStatus = await OrderModel.findByIdAndUpdate(
      id,
      {
        orderStatus: status,
        paymentIntent: {
          status,
        },
      },
      { new: true }
    );

    res.json(updateOrderStatus);
  } catch (e) {
    return errorResponse(res, 500, "internal server error");
  }
};

module.exports = {
  registerUser,
  loginUser,
  logOutHandle,
  refreshTokenUser,
  getAllUsers,
  getAUser,
  updateAUser,
  blockUser,
  unblockUser,
  getAUserAndDelete,
  handleRefreshToken,
  changeUserPassword,
  forgotPasswordToken,
  resetPassword,
  loginAdminUser,
  getWishlist,
  saveAddress,
  getUserCart,
  emptyCart,
  applyCoupon,
  createOrder,
  getOrders,
  updateOrderStatus,
};
