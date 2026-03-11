const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientHistory,
  addPatientHistory,
} = require("../controllers/patientController");

const { protect } = require("../middleware/authMiddleware");

// ================== Ensure uploads folder exists ==================
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// ================== Multer configuration ==================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ================== Medical History Routes ==================
// Place BEFORE "/:id" to avoid conflicts
router.get("/:id/history", protect, getPatientHistory);          // GET history
router.post("/:id/history", protect, addPatientHistory);         // ADD history

// ================== Patient CRUD Routes ==================
router.get("/", protect, getPatients);                            // GET all patients
router.post("/", protect, upload.single("profilePhoto"), createPatient); // CREATE patient
router.get("/:id", protect, getPatientById);                     // GET patient by ID
router.put("/:id", protect, upload.single("profilePhoto"), updatePatient); // UPDATE patient
router.delete("/:id", protect, deletePatient);                   // DELETE patient

module.exports = router;