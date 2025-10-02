const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { errorResponse, internalServerError } = require("./response");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse(res, 401, "authorization type not provided");
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //console.log(decoded);

    const user = await User.findById(decoded?.id);
    if (!user) {
      return errorResponse(res, 401, "user not found with this id");
    }
    req.user = user;
    next();
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};

const isAdminMiddleWare = async (req, res, next) => {
  try {
    const { email } = req.user;
    const adminUser = await User.findOne({ email });
    if (!adminUser) {
      return errorResponse(res, 400, "no user with this email");
    }
    if (adminUser?.roles !== "admin") {
      return errorResponse(res, 400, "register as an admin to continue");
    }
    next();
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};
const isInstructorMiddleWare = async (req, res, next) => {
  try {
    const { email } = req.user;
    const instructorUser = await User.findOne({ email });
    if (!instructorUser) {
      return errorResponse(res, 400, "no user with this email");
    }
    if (instructorUser?.roles !== "instructor") {
      return errorResponse(res, 400, "register as an instructor to continue");
    }
    next();
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};

const isAdmin_InstructorMiddleware = async (req, res, next) => {
  const { email } = req.user;
  try {
    const isAdminInstructor = await User.findOne({ email });
    if (!isAdminInstructor) {
      return errorResponse(res, 400, "no user found with this email");
    }
    if (
      (isAdminInstructor.roles !== "admin" ||
        isAdminInstructor.roles !== "instructor") === false
    ) {
      return errorResponse(res, 400, "only admin and instructor can do this");
    }

    next();
  } catch (e) {
    internalServerError(res, e);
  }
};

const restrictTo = async (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.roles)) {
      throw new Error("you are not authorized");
    } else {
      next();
    }
  };
};
module.exports = {
  authMiddleware,
  isAdminMiddleWare,
  isInstructorMiddleWare,
  isAdmin_InstructorMiddleware, restrictTo
};
