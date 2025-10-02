const {
  postQna,
  updateQna,
  deleteQna,
  getAQna,
  getAQnaSlug,
  getAllQna,
  getQna,
  updateQuestion,
  updateAnswer,
  postAnswer,
} = require("../controllers/qna/qnaController");
 
const {postTag} = require("../controllers/qna/qnaTagController")
const {
  authMiddleware,
  isAdminMiddleWare,
  restrictTo,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/post", authMiddleware, restrictTo("admin"), postQna);

//get

router.get("/:id", authMiddleware, restrictTo("admin"), getQna);
//router.get("/:slug", authMiddleware, restrictTo("admin"), getAQnaSlug);
router.get("/", authMiddleware, restrictTo("admin"), getAllQna);

//put
router.put("/update/:id", authMiddleware, restrictTo("admin"), updateQuestion);

//delete
router.delete(
  "/delete/:postId/quesId, ansId",
  authMiddleware,
  restrictTo("admin"),
  deleteQna
);

//answer
router.put(
  "/update/answer/:id",
  authMiddleware,
  restrictTo("admin"),
  updateAnswer
);
router.create(
  "/create/answer/:postId",
  authMiddleware,
  restrictTo("admin"),
  postAnswer
);




// tags


// post
router.post("/post/tags", authMiddleware, restrictTo("admin"), postTag);

//get

router.get("/:id", authMiddleware, restrictTo("admin"), getTag);
//router.get("/:slug", authMiddleware, restrictTo("admin"), getATagSlug);
router.get("/", authMiddleware, restrictTo("admin"), getAllTag);

//put
router.put("/update/:id", authMiddleware, restrictTo("admin"), updateQuestion);

module.exports = router;
