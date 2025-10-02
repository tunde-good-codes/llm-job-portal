const {
  createBlog,
  getAllBlog,
  getABlog,
  updateABlog,
  deleteABlog,
} = require("../controllers/blogController");

const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createBlog);

//get

router.get("/", getAllBlog);
router.get("/:id", getABlog);

//put
router.put("/update/:id", updateABlog);

//delete
router.delete("/delete/:id", deleteABlog);

module.exports = router;
