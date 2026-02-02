// profile.routes.js
const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { getProfile, updateProfile } = require("../controllers/profile.controller");
router.get("/me", auth, getProfile);
router.put("/me", auth, updateProfile);
module.exports = router;
