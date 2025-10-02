const express = require("express");
const {
  registerUser,
  loginUser,
  logoutUser,
  getAllUsers,
  getAUser,
  getAUserAndDelete,
  updateAUser,
  blockUser,
  unblockUser,
  handleRefreshToken,
  logOutHandle,
  changeUserPassword,
  forgotPasswordToken,
  resetPassword,
  loginAdminUser,
  getWishlist,
  saveAddress,
  emptyCart,
  createOrder,
  getOrders,
  updateOrderStatus,
} = require("../controllers/userController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");
const rateLimit = require("../utils/reqLimit");

const router = express.Router();

// get routes
router.get("/user/:id", authMiddleware, isAdminMiddleWare, getAUser);
router.get("/all-users", authMiddleware, isAdminMiddleWare, getAllUsers);
router.get("/cart", authMiddleware, getAllUsers);
router.get("/get-orders", authMiddleware, getOrders);
router.get("/get-wishlist", authMiddleware, getWishlist);
router.get("/logout", logOutHandle);
router.get("/refresh", handleRefreshToken);



//post routes
router.post("/register",rateLimit(60*60*1000, "Hours", 50, "Only 50 requests allowed at this time") , registerUser);
router.post("/login", loginUser);
router.post("/forgot-password-token", forgotPasswordToken);
router.post("/cart/create-order", authMiddleware, createOrder);
router.post("/cart-applyCoupon", authMiddleware, forgotPasswordToken);

router.post("/admin-login", loginAdminUser);

// put routes

router.put("/block-user/:id", authMiddleware, isAdminMiddleWare, blockUser);
router.put("/unblock-user/:id", authMiddleware, isAdminMiddleWare, unblockUser);
router.put("/change-password", authMiddleware, changeUserPassword);
router.put("/update-user", authMiddleware, updateAUser);
router.put("/save-address", authMiddleware, saveAddress);
router.put(
  "/update-order/:id",
  authMiddleware,
  isAdminMiddleWare,
  updateOrderStatus
);

router.put("/change-password", authMiddleware, changeUserPassword);
router.put("/reset-password/:token", resetPassword);

// delete routes
router.delete("/empty-delete", authMiddleware, emptyCart);
router.delete(
  "/user/:id",
  authMiddleware,
  isAdminMiddleWare,
  getAUserAndDelete
);

module.exports = router;
