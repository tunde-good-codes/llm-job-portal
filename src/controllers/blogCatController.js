const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const BlogCategory = require("../models/BlogCategory");

const createBlogCategory = async (req, res) => {
  try {
    logger.info("create blog category");
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const newCat = await BlogCategory.create(req.body);
    if (!newCat) {
      return errorResponse(res, 400, "error creating new blog category");
    }

    return successResponse(res, 201, "new blog-cat created", newCat);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllBlogCategory = async (req, res) => {
  try {
    logger.info("getting all blog cats");
    const allCats = await BlogCategory.find();
    if (!allCats) return errorResponse(res, 400, "error fetching blog cats");
    const cat = {
      total: allCats.length,

      allCats,
    };
    return successResponse(res, 200, "all blog cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getABlogCategory = async (req, res) => {
  try {
    logger.info("getting a blog cat");
    const { id } = req.params;
        const {slug} = req.params;

    const allCat = await BlogCategory.findOne({slug});
    if (!allCat) return errorResponse(res, 400, "error fetching blog cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all blog cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteABlogCategory = async (req, res) => {
  try {
    logger.info("deleting a blog cat");
    const { id } = req.params;
    const allCat = await BlogCategory.findByIdAndDelete(id);
    if (!allCat) return errorResponse(res, 400, "error deleting blog cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all blog cat deleted!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateABlogCategory = async (req, res) => {
  try {
    logger.info("updating a blog cat");
    const { id } = req.params;
    
    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    
    const updatedCat = await BlogCategory.findByIdAndUpdate(id, req.body, { new: true });
    
    if (!updatedCat) return errorResponse(res, 400, "error updating blog category");
    
    return successResponse(res, 200, "blog category updated successfully!", updatedCat);
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = { createBlogCategory, getAllBlogCategory, getABlogCategory, updateABlogCategory, deleteABlogCategory };
