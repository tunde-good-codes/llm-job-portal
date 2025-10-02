const { errorResponse, successResponse } = require("../middleware/response");
const BrandCategory = require("../models/Brand");
const logger = require("../utils/logger");

const createBrandCategory = async (req, res) => {
  logger.info("creating Brand cat")

  try {
    const cat = await BrandCategory.create(req.body);
    if (!cat) {
      return errorResponse(res, 400, "error creating category");
    }
    return successResponse(res, 201, "category created!", cat);
  } catch (e) {
    return errorResponse(res, 500, "internal server: " + e.message);
  }
};

const updateBrandCategory = async (req, res) => {
  logger.info("updating Brand category");

  try {
    const { id } = req.params;
    const updateCat = await BrandCategory.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updateCat) {
      return errorResponse(res, 400, "error editing cat");
    }
    return successResponse(res, 200, "update cat successfully", updateCat);
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};

const deleteBrandCategory = async (req, res) => {
  logger.info("deleting Brand category");

  try {
    const { id } = req.params;
    const deleteCat = await BrandCategory.findByIdAndDelete(id, req.body, {
      new: true,
    });
    if (!deleteCat) {
      return errorResponse(res, 400, "error deleting cat");
    }
    return successResponse(res, 200, "delete cat successfully", deleteCat);
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};

const getAllBrandCat = async (req, res) => {
  logger.info("get all Brand cats");
  try {
    const allBrandCat = await BrandCategory.find();
    if (!allBrandCat) {
      return errorResponse(res, 400, "error getting all cats");
    }

    return successResponse(res, 200, "cat fetched!", allBrandCat);
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};
const getABrandCat = async (req, res) => {
  logger.info("get a Brand cats");
  const { id } = req.params;
  try {
    const allBrandCat = await BrandCategory.findById(id);
    if (!allBrandCat) {
      return errorResponse(res, 400, "error getting all cats");
    }

    return successResponse(res, 200, "cat fetched!", allBrandCat);
  } catch (e) {
    return errorResponse(res, 500, "internal server error: " + e.message);
  }
};

module.exports = {
  createBrandCategory,
  updateBrandCategory,
  deleteBrandCategory,
  getABrandCat,
  getAllBrandCat,
};
