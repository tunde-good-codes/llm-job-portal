
const { postVideo, getAVideo, updateAVideo, deleteAVideo, getAllVideo } = require("../controllers/videoController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/post", authMiddleware, isAdminMiddleWare, postVideo);

//get

router.get("/:slug", getAVideo);
router.get("/",  getAllVideo);

//put
 router.put("/update/:id", authMiddleware, isAdminMiddleWare, updateAVideo);

 //delete
router.delete("/delete/:id", deleteAVideo);

module.exports = router;
