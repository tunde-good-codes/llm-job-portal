const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const Tutorial = require("../models/Tutorial");

const createTutorial = async (req, res) => {
  try {
    logger.info("create tutorial category");
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    if (req.body.tutorialCategory) {
      req.body.tutorialCategorySlug = slugify(
        req.body.tutorialCategory.toLowerCase()
      );
    }

    const tutorial = await Tutorial.create(req.body);
    if (!tutorial) {
      return errorResponse(res, 400, "error creating new tutorial");
    }

    return successResponse(res, 201, "new tutorial created", tutorial);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllTutorial = async (req, res) => {
  try {
    logger.info("getting all tut cats");
    const tutorials = await Tutorial.find();
    if (!tutorials) return errorResponse(res, 400, "error fetching tut cats");
    const cat = {
      total: tutorials.length,

      tutorials,
    };
    return successResponse(res, 200, "all tut cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getATutorial = async (req, res) => {
  const { slug, type } = req.params;
  try {
    logger.info("getting a tut cat");
    const tutorial = await Tutorial.findOne({
      slug,
      tutorialCategorySlug: type,
    });

    const getTutorialTopic = await Tutorial.findOne({
      tutorialCategorySlug: type,
    })
      .select("topicName title slug tutorialCategorySlug")
      .sort("createdAt");


    if (!tutorial) return errorResponse(res, 400, "error fetching tutorial ");

    const data = {
      totalTutorial: tutorial.length,
      totalTutorialTopic: getTutorialTopic.length,

      tutorial, getTutorialTopic
    };
    return successResponse(res, 200, "all tutorial data fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteATutorial = async (req, res) => {
  try {
    logger.info("deleting a tutorial");
    const { id } = req.params;
    const tutorial = await Tutorial.findByIdAndDelete(id);
    if (!tutorial) return errorResponse(res, 400, "error deleting tut");
    
    return successResponse(res, 200, "all tut cat deleted!", tutorial);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateATutorial = async (req, res) => {
  try {
    logger.info("updating a tut cat");
    const { id } = req.params;

    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }
    if (req.body.tutorialCategory) {
      req.body.tutorialCategorySlug = slugify(
        req.body.tutorialCategory.toLowerCase()
      );
    }


    const updatedTutorial = await Tutorial.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedTutorial)
      return errorResponse(res, 400, "error updating tut category");

    return successResponse(
      res,
      200,
      "tut category updated successfully!",
      updatedTutorial
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  createTutorial,
  getAllTutorial,
  getATutorial,
  updateATutorial,
  deleteATutorial,
};
