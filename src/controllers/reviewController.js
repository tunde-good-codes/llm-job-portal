const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const Review = require("../models/Review");
const logger = require("../utils/logger");

const createReview = async (req, res) => {
  logger.info("creating review");
  try {
    const { _id } = req.user;
    const { comment, color } = req.body;
    const data = {
      user: _id,
      comment,
      color,
    };
    const review = await Review.create(data);
    if (!review) {
      return errorResponse(res, 400, "error creating review");
    }

    return successResponse(res, 201, "review created successfully", review);
  } catch (e) {
    return internalServerError(res, e);
  }
};

const getAllReview = async (req, res) => {
  try {
    logger.info("getting all reviews");
    const reviews = await Review.find().populate("user");
    if (!reviews) return errorResponse(res, 400, "error fetching reviews");
    const review = {
      total: reviews.length,

      reviews,
    };
    return successResponse(res, 200, "all review fetched!", review);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getAReview = async (req, res) => {
  try {
    logger.info("getting a review");
    const { id } = req.params;
    const review = await Review.findById(id);
    if (!review) return errorResponse(res, 400, "error fetching review");
    const data = {
      total: review.length,

      review,
    };
    return successResponse(res, 200, "all review fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteAReview = async (req, res) => {
  try {
    logger.info("deleting a review");
    const { id } = req.params;
    const review = await Review.findByIdAndDelete(id);
    if (!review) return errorResponse(res, 400, "error deleting reviews");
    const data = {
      total: review.length,

      review,
    };
    return successResponse(res, 200, "all review deleted!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateReviewStatus = async (req, res) => {
    const {id} = req.params;
  try {
    logger.info("updating a review");

    const updatedReview = await Review.findByIdAndUpdate(
      id,
      { isApproved: req.body.isApproved },
      {
        new: true,
      }
    );

    if (!updatedReview)
      return errorResponse(res, 400, "error updating review");

    return successResponse(
      res,
      200,
      "review updated successfully!",
      updatedReview
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = { createReview, getAReview, getAllReview, deleteAReview, updateReviewStatus  };
