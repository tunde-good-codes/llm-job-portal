const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const TutCategory = require("../models/TutCategory");

const createTutCategory = async (req, res) => {
  try {
    logger.info("create tut category");
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const newCat = await TutCategory.create(req.body);
    if (!newCat) {
      return errorResponse(res, 400, "error creating new tut category");
    }

    return successResponse(res, 201, "new tut-cat created", newCat);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllTutCategory = async (req, res) => {
  try {
    logger.info("getting all tut cats");
    const allCats = await TutCategory.find();
    if (!allCats) return errorResponse(res, 400, "error fetching tut cats");
    const cat = {
      total: allCats.length,

      allCats,
    };
    return successResponse(res, 200, "all tut cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getATutCategory = async (req, res) => {
  try {
    logger.info("getting a tut cat");
    const {slug} = req.params;
    const allCat = await TutCategory.findOne({slug});
    if (!allCat) return errorResponse(res, 400, "error fetching tut cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all tut cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteATutCategory = async (req, res) => {
  try {
    logger.info("deleting a tut cat");
    const { id } = req.params;
    const allCat = await TutCategory.findByIdAndDelete(id);
    if (!allCat) return errorResponse(res, 400, "error deleting tut cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all tut cat deleted!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateATutCategory = async (req, res) => {
  try {
    logger.info("updating a tut cat");
    const { id } = req.params;
    
    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    
    const updatedCat = await TutCategory.findByIdAndUpdate(id, req.body, { new: true });
    
    if (!updatedCat) return errorResponse(res, 400, "error updating tut category");
    
    return successResponse(res, 200, "tut category updated successfully!", updatedCat);
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = { createTutCategory, getAllTutCategory, getATutCategory, updateATutCategory, deleteATutCategory };
