const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const Course = require("../models/Course");
const User = require("../models/User");

const createCourse = async (req, res) => {
  try {
    logger.info("create Course category");
    const { _id } = req.user;

    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    if (_id) {
      req.body.instructor = _id;
    }
    const course = await Course.create(req.body);
    if (!course) {
      return errorResponse(res, 400, "error creating new Course");
    }

    return successResponse(res, 201, "new Course created", course);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllCourse = async (req, res) => {
  try {
    logger.info("getting all course cats");
    const courses = await Course.find();
    if (!courses) return errorResponse(res, 400, "error fetching course cats");
    const cat = {
      total: courses.length,
      courses,
    };
    return successResponse(res, 200, "all course cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};

const getAllCourseByCategory = async (req, res) => {
  try {
    logger.info("getting all course cats");
    const { category } = req.params;
    const Courses = await Course.findOne({ category });
    if (!courses) return errorResponse(res, 400, "error fetching course cats");
    const cat = {
      total: courses.length,
      courses,
    };
    return successResponse(res, 200, "all course cat fetched!", cat);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getACourse = async (req, res) => {
  const { slug } = req.params;
  try {
    logger.info("getting a course cat");
    const course = await Course.findOne({
      slug,
    });

    if (!course) return errorResponse(res, 400, "error fetching Course ");

    const data = {
      totalCourse: course.length,

      course,
    };
    return successResponse(res, 200, "all Course data fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteACourse = async (req, res) => {
  try {
    logger.info("deleting a Course");
    const { id } = req.params;
    const course = await Course.findByIdAndDelete(id);
    if (!course) return errorResponse(res, 400, "error deleting course");

    return successResponse(res, 200, "all course cat deleted!", course);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateACourse = async (req, res) => {
  try {
    logger.info("updating a course cat");
    const { id } = req.params;

    // Add slug update logic if title is being updated
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    const updatedCourse = await Course.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedCourse)
      return errorResponse(res, 400, "error updating course category");

    return successResponse(
      res,
      200,
      "course category updated successfully!",
      updatedCourse
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

const getParticularInstructorCourse = async (req, res) => {
  logger.info("getting instructor course");

  try {
    const { _id } = req.user;
    const getCourse = await Course.find({ instructor: _id });
    if (!getCourse) {
      return errorResponse(res, 400, "error get instructor course");
    }

    return successResponse(res, 200, "course fetched", getCourse);
  } catch (e) {
    return internalServerError(res, e);
  }
};

const checkEnrolment = async (req, res) => {
  const { courseId } = req.params;
  const { id } = req.user;
  const user = await User.findById(id);

  let ids = [];
  for (let index = 0; index < user.courses.length; index++) {
    if (user.courses.length > 0) {
      ids.push(user.courses[index].toString());
    }
  }

  return successResponse(res, 200, "user courses checked!");
};

const freeEnrolment = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (course.paid) return;

    const addCourseToUser = await User.findByIdAndUpdate(
      req.user.id,
      { $push: { courses: course?._id } },
      { new: true }
    );

    return successResponse(res, 200, "free enrollment");
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  createCourse,
  getAllCourse,
  getACourse,
  updateACourse,
  deleteACourse,
  getAllCourseByCategory,
  getParticularInstructorCourse,
  checkEnrolment, freeEnrolment
};
