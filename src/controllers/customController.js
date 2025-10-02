const { default: slugify } = require("../../node_modules/slugify/slugify");
const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const logger = require("../utils/logger");
const ApiFeatures = require("../utils/apiFeatures");
const createOne = (Model) => {
  return async (req, res) => {
    logger.info("creating new data");
    try {
      if (req.body.title) {
        req.body.slug = slugify(req.body.title.toLowerCase());
      }
      const data = await Model.create(req.body);
      if (!data) {
        return errorResponse(res, 400, "error creating new data");
      }

      return successResponse(res, 201, "new data created", data);
    } catch (e) {
      internalServerError(res, e);
    }
  };
};

const updateOneData = (Model) => {
  return async (req, res) => {
    try {
      if (req.body.title) {
        req.body.slug = slugify(req.body.title.toLowerCase());
      }

      const { id } = req.params;

      const data = await Model.findByIdAndUpdate(id, req.body, { new: true });
      if (!data) {
        return errorResponse(res, 400, "error update data");
      }
      return successResponse(res, 200, "updated successful", data);
    } catch (e) {
      internalServerError(res, e);
    }
  };
};

const deleteOneData = (Model) => {
  return async (req, res) => {
    try {
      if (req.body.title) {
        req.body.slug = slugify(req.body.title.toLowerCase());
      }
      const { id } = req.params;

      const data = await Model.findByIdAndDelete(id);

      if (!data) {
        return errorResponse(res, 400, "error deleting data");
      }

      return successResponse(res, 200, "deleted successfully", data);
    } catch (e) {
      return internalServerError(res, e);
    }
  };
};

const getOneData = (Model, populateOptions) => {
  return async (req, res) => {
    try {
      const { id, slug } = req.params;
      let query;
      if (id) {
        query = Model.findById(id);
      }
      if (slug) {
        query = Model.findOne({ slug });
      }
      if (populateOptions) {
        query = query.populate(populateOptions);
      }
      const data = await query;
      if (!data) {
        return errorResponse(res, 400, "data not fetched!");
      }

      return successResponse(res, 200, "data fetched", data);
    } catch (e) {
      internalServerError(res, e);
    }
  };
};

const getAllData = (Model, populateOptions) => {
  return async (req, res) => {
    try {
      let filter = {};
      let features = new ApiFeatures(Model.find(filter), req.query)
        .filter()
        .sort()
        .limitFields()
        .paginate();
        let query;
      if (populateOptions) {
        query = features.query.populate(populateOptions);
      } else {
        query = features.query;
      }
      const data = await features.query;
      if (!data) {
        return errorResponse(res, 400, "error getting data");
      }

      return successResponse(res, 200, "data fetched successfully", data);
    } catch (e) {
      return internalServerError(res, e);
    }
  };
};

module.exports = {
  createOne,
  updateOneData,
  deleteOneData,
  getOneData,
  getAllData,
};
