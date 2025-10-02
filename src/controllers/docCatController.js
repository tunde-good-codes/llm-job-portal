const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const DocCategory = require("../models/DocCategory");

const createDocCategory = async (req, res) => {
  try {
    logger.info("create documentation category");
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const newCat = await DocCategory.create(req.body);
    if (!newCat) {
      return errorResponse(
        res,
        400,
        "error creating new documentation category"
      );
    }

    return successResponse(res, 201, "new documentation-cat created", newCat);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllDocCategory = async (req, res) => {
  try {
    logger.info("getting all documentation cats");
    const allCats = await DocCategory.find();
    if (!allCats)
      return errorResponse(res, 400, "error fetching documentation cats");
    const cat = {
      total: allCats.length,

      allCats,
    };
    return successResponse(res, 200, "all documentation cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getADocCategory = async (req, res) => {
  try {
    logger.info("getting a documentation cat");
        const {slug} = req.params;

    const allCat = await DocCategory.findOne({slug});
    if (!allCat)
      return errorResponse(res, 400, "error fetching documentation cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all documentation cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteADocCategory = async (req, res) => {
  try {
    logger.info("deleting a documentation cat");
    const { id } = req.params;
    const allCat = await DocCategory.findByIdAndDelete(id);
    if (!allCat)
      return errorResponse(res, 400, "error deleting documentation cats");
    const cat = {
      total: allCat.length,

      allCat,
    };
    return successResponse(res, 200, "all documentation cat deleted!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateADocCategory = async (req, res) => {
  try {
    logger.info("updating a documentation cat");
    const { id } = req.params;

    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const updatedCat = await DocCategory.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedCat)
      return errorResponse(res, 400, "error updating documentation category");

    return successResponse(
      res,
      200,
      "documentation category updated successfully!",
      updatedCat
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  createDocCategory,
  getAllDocCategory,
  getADocCategory,
  updateADocCategory,
  deleteADocCategory,
};
