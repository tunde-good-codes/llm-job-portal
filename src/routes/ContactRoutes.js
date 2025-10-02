const {
  createContact,
  getAContact,
  getAllContact,
  updateAContact,
  deleteAContact,
} = require("../controllers/contactController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createContact);

//get

router.get("/:id", getAContact);
router.get("/", authMiddleware, isAdminMiddleWare, getAllContact);

//put
router.put("/update/:id", authMiddleware, isAdminMiddleWare, updateAContact);

//delete
router.delete("/delete/:id", deleteAContact);

module.exports = router;
