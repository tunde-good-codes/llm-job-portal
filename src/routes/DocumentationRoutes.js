const {
  postDocumentation,
  getADocumentation,
  updateADocumentation,
  deleteADocumentation,
  getAllDocumentation,
} = require("../controllers/docController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/post", authMiddleware, isAdminMiddleWare, postDocumentation);

//get

router.get("/:slug", getADocumentation);
router.get("/", getAllDocumentation);

//put
router.put(
  "/update/:id",
  authMiddleware,
  isAdminMiddleWare,
  updateADocumentation
);

//delete
router.delete("/delete/:id", deleteADocumentation);

module.exports = router;
