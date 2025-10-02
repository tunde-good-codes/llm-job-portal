const {
  createReview,
  getAReview,
  getAllReview,
  deleteAReview,
  updateReviewStatus,
} = require("../controllers/reviewController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post

router.post("/create-review", authMiddleware, createReview);

//get

router.get("/:id", authMiddleware, getAReview);
router.get("/", getAllReview);

//delete

router.delete("/:id", authMiddleware, isAdminMiddleWare, deleteAReview);

//update

router.put(
  "/update/:id",
  authMiddleware,
  isAdminMiddleWare,
  updateReviewStatus
);
