const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const CourseCategory = require("../models/CourseCategory");

const createCourseCategory = async (req, res) => {
  try {
    logger.info("create Course category");
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const newCat = await CourseCategory.create(req.body);
    if (!newCat) {
      return errorResponse(res, 400, "error creating new Course category");
    }

    return successResponse(res, 201, "new Course-cat created", newCat);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllCourseCategory = async (req, res) => {
  try {
    logger.info("getting all Course cats");
    const allCats = await CourseCategory.find();
    if (!allCats) return errorResponse(res, 400, "error fetching Course cats");
    const cat = {
      total: allCats.length,

      allCats,
    };
    return successResponse(res, 200, "all Course cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getACourseCategory = async (req, res) => {
  try {
    logger.info("getting a Course cat");
    const { id } = req.params;
        const {slug} = req.params;

    const allCat = await CourseCategory.findOne({slug});
    if (!allCat) return errorResponse(res, 400, "error fetching Course cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all Course cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteACourseCategory = async (req, res) => {
  try {
    logger.info("deleting a Course cat");
    const { id } = req.params;
    const allCat = await CourseCategory.findByIdAndDelete(id);
    if (!allCat) return errorResponse(res, 400, "error deleting Course cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all Course cat deleted!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateACourseCategory = async (req, res) => {
  try {
    logger.info("updating a Course cat");
    const { id } = req.params;
    
    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    
    const updatedCat = await CourseCategory.findByIdAndUpdate(id, req.body, { new: true });
    
    if (!updatedCat) return errorResponse(res, 400, "error updating Course category");
    
    return successResponse(res, 200, "Course category updated successfully!", updatedCat);
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = { createCourseCategory, getAllCourseCategory, getACourseCategory, updateACourseCategory, deleteACourseCategory };
