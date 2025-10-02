const express = require("express");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");
const {
  createBrandCategory,
  getAllBrandCat,
  getABrandCat,
  updateBrandCategory,
  deleteBrandCategory,
} = require("../controllers/brandController");
const router = express.Router();

router.post("/", authMiddleware, isAdminMiddleWare, createBrandCategory);
router.get("/", getAllBrandCat);
router.get("/:id", getABrandCat);
router.put("/:id", authMiddleware, isAdminMiddleWare, updateBrandCategory);
router.delete("/:id", deleteBrandCategory);

module.exports = router;
