const express = require("express");
const router = express.Router();
const {
  getMe,
  getAllUsers,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const { protect, authorize } = require("../middleware/authMiddleware"); // <-- changed

router.get("/me", protect, getMe);

router.get("/", protect, authorize("admin"), getAllUsers);

router.put("/:id", protect, updateUser);

router.delete("/:id", protect, authorize("admin"), deleteUser);

module.exports = router;