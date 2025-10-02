
const { postWorkWithUs, updateWorkWithUs, deleteWorkWithUs, getAWorkWithUs, getAWorkWithUsSlug, getAllWorkWithUs } = require("../controllers/workController");
const {
  authMiddleware,
  isAdminMiddleWare,
  restrictTo,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/post", authMiddleware, restrictTo("admin"), postWorkWithUs);

//get

router.get("/:id", authMiddleware, restrictTo("admin"), getAWorkWithUs);
router.get("/:slug", authMiddleware, restrictTo("admin"), getAWorkWithUsSlug);
router.get("/", authMiddleware, restrictTo("admin"),  getAllWorkWithUs);

//put
router.put("/update/:id", authMiddleware, restrictTo("admin"), updateWorkWithUs);

//delete
router.delete("/delete/:id", authMiddleware, restrictTo("admin"), deleteWorkWithUs);

module.exports = router;
