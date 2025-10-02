const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const VideoCategory = require("../models/VideoCategory");

const createVideoCategory = async (req, res) => {
  try {
    logger.info("create video category");
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const newCat = await VideoCategory.create(req.body);
    if (!newCat) {
      return errorResponse(res, 400, "error creating new video category");
    }

    return successResponse(res, 201, "new video-cat created", newCat);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllVideoCategory = async (req, res) => {
  try {
    logger.info("getting all video cats");
    const allCats = await VideoCategory.find();
    if (!allCats) return errorResponse(res, 400, "error fetching video cats");
    const cat = {
      total: allCats.length,

      allCats,
    };
    return successResponse(res, 200, "all video cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getAVideoCategory = async (req, res) => {
  try {
    logger.info("getting a video cat");
    const { id } = req.params;
        const {slug} = req.params;

    const allCat = await VideoCategory.findOne({slug});
    if (!allCat) return errorResponse(res, 400, "error fetching video cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all video cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteAVideoCategory = async (req, res) => {
  try {
    logger.info("deleting a video cat");
    const { id } = req.params;
    const allCat = await VideoCategory.findByIdAndDelete(id);
    if (!allCat) return errorResponse(res, 400, "error deleting video cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all video cat deleted!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateAVideoCategory = async (req, res) => {
  try {
    logger.info("updating a video cat");
    const { id } = req.params;
    
    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    
    const updatedCat = await VideoCategory.findByIdAndUpdate(id, req.body, { new: true });
    
    if (!updatedCat) return errorResponse(res, 400, "error updating video category");
    
    return successResponse(res, 200, "video category updated successfully!", updatedCat);
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = { createVideoCategory, getAllVideoCategory, getAVideoCategory, updateAVideoCategory, deleteAVideoCategory };
