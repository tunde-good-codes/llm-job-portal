const {
  createVideoCategory,
  getAllVideoCategory,
  getAVideoCategory,
  updateAVideoCategory,
  deleteAVideoCategory,
} = require("../controllers/VideoCatController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createVideoCategory);

//get

router.get("/", getAllVideoCategory);
router.get("/:slug", getAVideoCategory);

//put
router.put("/update/:id", updateAVideoCategory);

//delete
router.delete("/delete/:id", deleteAVideoCategory);

module.exports = router;
