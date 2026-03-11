const User = require("../models/User");

// ================= GET LOGGED USER =================
exports.getMe = async (req, res) => {
  res.json(req.user);
};

// ================= GET ALL USERS (ADMIN) =================
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// ================= UPDATE USER =================
exports.updateUser = async (req, res) => {
  const { name, email, specialization } = req.body;

  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name || user.name;
  user.email = email || user.email;
  user.specialization = specialization || user.specialization;

  const updatedUser = await user.save();

  res.json({
    id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    role: updatedUser.role,
    specialization: updatedUser.specialization,
  });
};

// ================= DELETE USER (ADMIN) =================
exports.deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await user.deleteOne();
  res.json({ message: "User deleted successfully" });
};