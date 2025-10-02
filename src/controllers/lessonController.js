const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const Lesson = require("../models/Lesson");
const Course = require("../models/Course");

const createLesson = async (req, res) => {
  try {
    logger.info("create Lesson category");
    const { courseId } = req.params;

    const findCourse = await Course.findById(courseId);
    if (findCourse) {
      if (req.body.title) {
        req.body.slug = slugify(req.body.title.toLowerCase());
      }
      let lesson = await Lesson.create(req.body);
      let updateCourse = await Course.findByIdAndUpdate(
        courseId,
        {
          $push: { lessons: lesson._id },
        },
        { new: true }
      );

      const data = { lesson, updateCourse };
      return successResponse(res, 201, "lesson created for course", data);
    } else {
      return internalServerError(res, e);
    }
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllCourseLesson = async (req, res) => {
  try {
    logger.info("getting all Lesson cats");
    const { courseId } = req.params;
    const lessons = await Course.find()
      .where({ _id: courseId })
      .select("lessons");
    if (!lessons) return errorResponse(res, 400, "error fetching lesson cats");
    const cat = {
      total: lessons.length,
      lessons,
    };
    return successResponse(res, 200, "all Lesson cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};

const getAllLessonByCategory = async (req, res) => {
  try {
    logger.info("getting all Lesson cats");
    const { category } = req.params;
    const Lessons = await Lesson.findOne({ category });
    if (!Lessons) return errorResponse(res, 400, "error fetching Lesson cats");
    const cat = {
      total: Lessons.length,
      Lessons,
    };
    return successResponse(res, 200, "all Lesson cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getALesson = async (req, res) => {
  const { lessonId } = req.params;
  try {
    logger.info("getting a Lesson cat");
    const lesson = await Lesson.findOne({
      lesson: lessonId,
    });

    // const courseLesson = await Course.findOne({les})

    if (!lesson) return errorResponse(res, 400, "error fetching lesson ");

    const data = {
      totalLesson: lesson.length,

      lesson,
    };
    return successResponse(res, 200, "all lesson data fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteALesson = async (req, res) => {
  try {
    logger.info("deleting a Lesson");
    const { courseId, lessonId } = req.params;
    const removeLessonFromCourse = await Course.findByIdAndUpdate(
      courseId,
      { $pull: { lessons: lessonId } },
      { new: true }
    );
    const lesson = await Lesson.findByIdAndDelete(lessonId);

    return successResponse(res, 200, "all Lesson cat deleted!", lesson);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateALesson = async (req, res) => {
  try {
    logger.info("updating a Lesson cat");
    const { lessonId } = req.params;

    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const updatedLesson = await Lesson.findByIdAndUpdate(lessonId, req.body, {
      new: true,
    });

    if (!updatedLesson)
      return errorResponse(res, 400, "error updating Lesson category");

    return successResponse(
      res,
      200,
      "Lesson category updated successfully!",
      updatedLesson
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

const getParticularInstructorLesson = async (req, res) => {
  logger.info("getting instructor Lesson");

  try {
    const { _id } = req.user;
    const getLesson = await Lesson.find({ instructor: _id });
    if (!getLesson) {
      return errorResponse(res, 400, "error get instructor Lesson");
    }

    return successResponse(res, 200, "Lesson fetched", getLesson);
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  createLesson,
  getALesson,
  updateALesson,
  deleteALesson,
  getAllLessonByCategory,
  getParticularInstructorLesson,
  getAllCourseLesson,
};
