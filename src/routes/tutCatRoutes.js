const {
  createTutCategory,
  getAllTutCategory,
  getATutCategory,
  updateATutCategory,
  deleteATutCategory,
} = require("../controllers/tutCatController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createTutCategory);

//get

router.get("/", getAllTutCategory);
router.get("/:slug", getATutCategory);

//put
router.put("/update/:id", updateATutCategory);

//delete
router.delete("/delete/:id", deleteATutCategory);

module.exports = router;
