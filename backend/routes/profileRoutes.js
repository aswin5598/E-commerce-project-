const router = require("express").Router();
const { authMiddleware } = require("../middleware/authMiddleware");
const { getProfile, updateProfile, changePassword } = require("../controllers/profileController");

router.get("/me", authMiddleware, getProfile);
router.put("/me", authMiddleware, updateProfile);
router.put("/password", authMiddleware, changePassword);

module.exports = router;