const {
  subscribeNewsletter,
  unSubscribeNewsletter,
} = require("../controllers/newsletterCtrl");

const router = require("express").Router();

//post
router.post("/", subscribeNewsletter);
// delete
router.delete("/:id", unSubscribeNewsletter);

module.exports = router;
