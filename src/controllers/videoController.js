const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const Video = require("../models/Video");

const postVideo = async (req, res) => {
  if (req.body.title) {
    req.body.slug = slugify(req.body.title.toLowerCase());
  }

  try {
    const video = await Video.create(req.body);
    if (!video) {
      return errorResponse(res, 400, "error creating new Video");
    }

    return successResponse(res, 201, "new Video created", Video);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllVideo = async (req, res) => {
  try {
    logger.info("getting all Videos");
    const videos = await Video.find();
    if (!videos) return errorResponse(res, 400, "error fetching Videos");
    const data = {
      total: videos.length,
      videos,
    };
    return successResponse(res, 200, "all Video fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getAVideo = async (req, res) => {
  const { slug } = req.params;
  try {
    logger.info("getting a Video");
    const video = await Video.findOne({ slug });

    if (!video) return errorResponse(res, 400, "error fetching Video ");

    const data = {
      totalVideo: video.length,
      video,
    };
    return successResponse(res, 200, "all Video data fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteAVideo = async (req, res) => {
  try {
    logger.info("deleting a Video");
    const { id } = req.params;
    const video = await Video.findByIdAndDelete(id);
    if (!video) return errorResponse(res, 400, "error deleting Video");

    return successResponse(res, 200, "all Video deleted!", video);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateAVideo = async (req, res) => {
  if (req.body.title) {
    req.body.slug = slugify(req.body.title.toLowerCase());
  }

  try {
    logger.info("updating a Video");
    const { id } = req.params;

    const updatedVideo = await Video.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
      }
    );

    if (!updatedVideo) return errorResponse(res, 400, "error updating Video");

    return successResponse(
      res,
      200,
      "Video updated successfully!",
      updatedVideo
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  postVideo,
  getAllVideo,
  getAVideo,
  updateAVideo,
  deleteAVideo,
};
