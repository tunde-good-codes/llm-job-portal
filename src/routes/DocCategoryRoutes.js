const {
  createDocCategory,
  getAllDocCategory,
  getADocCategory,
  updateADocCategory,
  deleteADocCategory,
} = require("../controllers/docCatController");

const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createDocCategory);

//get

router.get("/", getAllDocCategory);
router.get("/:slug", getADocCategory);

//put
router.put("/update/:id", updateADocCategory);

//delete
router.delete("/delete/:id", deleteADocCategory);

module.exports = router;
