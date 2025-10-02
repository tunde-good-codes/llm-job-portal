

const { createBlogCategory, getAllBlogCategory, getABlogCategory, updateABlogCategory, deleteABlogCategory } = require("../controllers/blogCatController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createBlogCategory);

//get

router.get("/", getAllBlogCategory);
router.get("/:slug", getABlogCategory);

//put
router.put("/update/:id", updateABlogCategory);

//delete
router.delete("/delete/:id", deleteABlogCategory);

module.exports = router;
