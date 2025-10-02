const { errorResponse, successResponse } = require("../middleware/response");
const Newsletter = require("../models/Newsletter");
const logger = require("../utils/logger");

const subscribeNewsletter = async (req, res) => {
  logger.info("creating Newsletter cat");

  try {
    const newsletter = await Newsletter.create(req.body);
    if (!newsletter) {
      return errorResponse(res, 400, "error creating newsletter");
    }
    return successResponse(res, 201, "newsletter created!", newsletter);
  } catch (e) {
    return errorResponse(res, 500, "internal server: " + e.message);
  }
};

const unSubscribeNewsletter = async (req, res) => {
  logger.info("deleting Newsletter ");
  const { id } = req.params;
  try {
    const newsletter = await Newsletter.findByIdAndDelete(id);
    if (!newsletter) {
      return errorResponse(res, 400, "error deleting newsletter");
    }
    return successResponse(res, 201, "newsletter deleted!", newsletter);
  } catch (e) {
    return errorResponse(res, 500, "internal server: " + e.message);
  }
};


module.exports = {
  subscribeNewsletter,
  unSubscribeNewsletter,
};
