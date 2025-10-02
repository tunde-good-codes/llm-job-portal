const {
  postSession,
  updateSession,
  deleteSession,
  getASession,
  getASessionSlug,
  getAllSession,
} = require("../controllers/sessionController");
const {
  authMiddleware,
  isAdminMiddleWare,
  restrictTo,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/post", authMiddleware, restrictTo("admin"), postSession);

//get

router.get("/:id", authMiddleware, restrictTo("admin"), getASession);
router.get("/:slug", authMiddleware, restrictTo("admin"), getASessionSlug);
router.get("/", authMiddleware, restrictTo("admin"), getAllSession);

//put
router.put(
  "/update/:id",
  authMiddleware,
  restrictTo("admin"),
  updateSession
);

//delete
router.delete(
  "/delete/:id",
  authMiddleware,
  restrictTo("admin"),
  deleteSession
);

module.exports = router;
