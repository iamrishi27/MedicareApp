const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Example protected route
router.get("/me", protect, (req, res) => {
  res.json(req.user);
});

module.exports = router;