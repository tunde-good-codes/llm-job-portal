const {
  postProjectCat,
  updateProjectCat,
  deleteProjectCat,
  getAProjectCat,
  getAProjectCatSlug,
  getAllProjectCat,
} = require("../controllers/projectCatController");
const {
  authMiddleware,
  isAdminMiddleWare,
  restrictTo,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/post", authMiddleware, restrictTo("admin"), postProjectCat);

//get

router.get("/:id", authMiddleware, restrictTo("admin"), getAProjectCat);
router.get("/:slug", authMiddleware, restrictTo("admin"), getAProjectCatSlug);
router.get("/", authMiddleware, restrictTo("admin"), getAllProjectCat);

//put
router.put(
  "/update/:id",
  authMiddleware,
  restrictTo("admin"),
  updateProjectCat
);

//delete
router.delete(
  "/delete/:id",
  authMiddleware,
  restrictTo("admin"),
  deleteProjectCat
);

module.exports = router;
