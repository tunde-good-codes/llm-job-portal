const {
  createCourse,
  getAllCourse,
  getACourse,
  updateACourse,
  deleteACourse,
  getAllCourseByCategory,
  getParticularInstructorCourse,
  checkEnrolment,
  freeEnrolment,
} = require("../controllers/courseController");
const { createLesson, deleteALesson, getALesson, getAllCourseLesson, updateALesson } = require("../controllers/lessonController");
const {
  authMiddleware,
  isAdminMiddleWare,
  restrictTo
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createCourse);

//get

router.get("/", getAllCourse);
router.get("/:category", getAllCourseByCategory);
router.get("/instructor-course", getParticularInstructorCourse);
router.get("/:slug", getACourse);

//put
router.put("/update/:id", updateACourse);

//delete
router.delete("/delete/:id", deleteACourse);

// lessons routes


router.post("/lesson/:courseId", authMiddleware, restrictTo("admin", "instructor"), createLesson);
router.get("/lesson/:lessonId", authMiddleware, restrictTo("admin", "instructor"), getALesson);
router.put("/lesson/:lessonId", authMiddleware, restrictTo("admin", "instructor"), updateALesson);
router.get("/lesson/:courseId", authMiddleware, restrictTo("admin", "instructor"),getAllCourseLesson);
router.delete("/lesson/:courseId/:lessonId", authMiddleware, restrictTo("admin", "instructor"), deleteALesson);



router.post("/check-enrollment/:courseId", authMiddleware, restrictTo("admin", "instructor"), checkEnrolment);
router.post("/free-enrollment/:courseId", authMiddleware, freeEnrolment);





module.exports = router;
