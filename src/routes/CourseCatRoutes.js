const {
  createCourseCategory,
  getAllCourseCategory,
  getACourseCategory,
  updateACourseCategory,
  deleteACourseCategory,
} = require("../controllers/CourseCatController");
const {
  authMiddleware,
  isAdminMiddleWare,
  isAdmin_InstructorMiddleware,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post(
  "/create",
  authMiddleware,
  isAdmin_InstructorMiddleware,
  createCourseCategory
);

//get

router.get("/", getAllCourseCategory);
router.get(
  "/:slug",
  authMiddleware,
  isAdmin_InstructorMiddleware,
  getACourseCategory
);

//put
router.put(
  "/update/:id",
  authMiddleware,
  isAdmin_InstructorMiddleware,
  updateACourseCategory
);

//delete
router.delete(
  "/delete/:id",
  authMiddleware,
  isAdmin_InstructorMiddleware,
  deleteACourseCategory
);

module.exports = router;
