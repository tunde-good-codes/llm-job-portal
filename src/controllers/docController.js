const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const Documentation = require("../models/Documentation");

const postDocumentation = async (req, res) => {
  if (req.body.title) {
    req.body.slug = slugify(req.body.title.toLowerCase());
  }

  try {
    const documentation = await Documentation.create(req.body);
    if (!documentation) {
      return errorResponse(res, 400, "error creating new Documentation");
    }

    return successResponse(
      res,
      201,
      "new Documentation created",
      documentation
    );
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllDocumentation = async (req, res) => {
  try {
    logger.info("getting all Documentations");
    const documentations = await Documentation.find();
    if (!documentations)
      return errorResponse(res, 400, "error fetching Documentations");
    const data = {
      total: documentations.length,
      documentations,
    };
    return successResponse(res, 200, "all Documentation fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getADocumentation = async (req, res) => {
  const { slug } = req.params;
  try {
    logger.info("getting a Documentation");
    const documentation = await Documentation.findOne({ slug });

    if (!documentation)
      return errorResponse(res, 400, "error fetching Documentation ");

    const data = {
      totalDocumentation: documentation.length,
      documentation,
    };
    return successResponse(res, 200, "all Documentation data fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteADocumentation = async (req, res) => {
  try {
    logger.info("deleting a Documentation");
    const { id } = req.params;
    const documentation = await Documentation.findByIdAndDelete(id);
    if (!documentation)
      return errorResponse(res, 400, "error deleting Documentation");

    return successResponse(
      res,
      200,
      "all Documentation deleted!",
      documentation
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateADocumentation = async (req, res) => {
  if (req.body.title) {
    req.body.slug = slugify(req.body.title.toLowerCase());
  }

  try {
    logger.info("updating a Documentation");
    const { id } = req.params;

    const updatedDocumentation = await Documentation.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
      }
    );

    if (!updatedDocumentation)
      return errorResponse(res, 400, "error updating Documentation");

    return successResponse(
      res,
      200,
      "Documentation updated successfully!",
      updatedDocumentation
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  postDocumentation,
  getAllDocumentation,
  getADocumentation,
  updateADocumentation,
  deleteADocumentation,
};
