const {
  postProject,
  updateProject,
  deleteProject,
  getAProject,
  getAProjectSlug,
  getAllProject,
} = require("../controllers/projectController");
const {
  authMiddleware,
  isAdminMiddleWare,
  restrictTo,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/post", authMiddleware, restrictTo("admin"), postProject);

//get

router.get("/:id", authMiddleware, restrictTo("admin"), getAProject);
router.get("/:slug", authMiddleware, restrictTo("admin"), getAProjectSlug);
router.get("/", authMiddleware, restrictTo("admin"), getAllProject);

//put
router.put(
  "/update/:id",
  authMiddleware,
  restrictTo("admin"),
  updateProject
);

//delete
router.delete(
  "/delete/:id",
  authMiddleware,
  restrictTo("admin"),
  deleteProject
);

module.exports = router;
