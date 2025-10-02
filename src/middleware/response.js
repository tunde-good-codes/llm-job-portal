const logger = require("../utils/logger");

function errorResponse(res, statusCode, message, error = null) {
  logger.error(message);

  return res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && error ? { error } : {}),
  });
}

function internalServerError(res, e) {
  const message = `Internal server error: ${e.message}`;
  logger.error(message);

  return res.status(500).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && e ? { error: e.stack } : {}),
  });
}


// utils/response.js

function successResponse(res, statusCode, message, data = null) {
  logger.info(message);

  return res.status(statusCode).json({
    success: true,
    message,
    ...(data ? { data } : {}), // only add `data` if provided
  });
}

module.exports = { successResponse, errorResponse, internalServerError };
