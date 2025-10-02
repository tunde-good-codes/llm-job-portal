
const { createTutorial, getATutorial, updateATutorial, deleteATutorial, getAllTutorial } = require("../controllers/tutorialController");
const {
  authMiddleware,
  isAdminMiddleWare,
} = require("../middleware/authMiddleware");

const router = require("express").Router();

// post
router.post("/create", authMiddleware, isAdminMiddleWare, createTutorial);

//get

router.get("/:type/:slug", getATutorial);
router.get("/", authMiddleware, isAdminMiddleWare, getAllTutorial);

//put
 router.put("/update/:id", authMiddleware, isAdminMiddleWare, updateATutorial);

 //delete
router.delete("/delete/:id", deleteATutorial);

module.exports = router;
