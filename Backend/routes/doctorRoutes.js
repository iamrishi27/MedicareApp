// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");

// const {
//   getDoctors,
//   getDoctorById,
//   updateDoctor,
//   deleteDoctor,
//   getDoctorMedicalHistory,
//   addMedicalHistory,
// } = require("../controllers/doctorController");

// const { protect, authorize } = require("../middleware/authMiddleware");

// // ===================== Ensure uploads folder exists =====================
// const uploadDir = path.join(__dirname, "../uploads");

// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir);
// }

// // ===================== Multer setup =====================
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadDir),
//   filename: (req, file, cb) =>
//     cb(null, Date.now() + "-" + file.originalname),
// });

// const upload = multer({ storage });

// // ===================== Protect all routes =====================
// router.use(protect);

// // ===================== Doctor routes =====================

// // Get all doctors
// router.get("/", authorize("admin", "doctor", "patient"), getDoctors);

// // Get doctor by ID
// router.get("/:id", authorize("admin", "doctor", "patient"), getDoctorById);

// // Update doctor
// router.put(
//   "/:id",
//   authorize("admin", "doctor"),
//   upload.single("profilePhoto"),
//   updateDoctor
// );

// // Delete doctor
// router.delete("/:id", authorize("admin"), deleteDoctor);

// // Get doctor medical history
// router.get(
//   "/medical-history/:id",
//   authorize("admin", "doctor", "patient"),
//   getDoctorMedicalHistory
// );

// // Add medical history
// router.post(
//   "/medical-history/add/:patientId",
//   authorize("doctor", "admin"),
//   addMedicalHistory
// );

// module.exports = router;


// routes/doctorRoutes.js

const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const {
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
  getPatientMedicalHistory, // ✅ match controller export
  addMedicalHistory,
} = require("../controllers/doctorController");

const { protect, authorize } = require("../middleware/authMiddleware");

// ===================== Ensure uploads folder exists =====================
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// ===================== Multer setup =====================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ===================== Protect all routes =====================
router.use(protect);

// ===================== Doctor routes =====================

// Get all doctors (accessible to admin, doctor, patient)
router.get("/", authorize("admin", "doctor", "patient"), getDoctors);

// Get doctor by ID (accessible to admin, doctor, patient)
router.get("/:id", authorize("admin", "doctor", "patient"), getDoctorById);

// Update doctor profile (only admin or doctor)
router.put(
  "/:id",
  authorize("admin", "doctor"),
  upload.single("profilePhoto"),
  updateDoctor
);

// Delete doctor (only admin)
router.delete("/:id", authorize("admin"), deleteDoctor);

router.get(
  "/medical-history/:patientId",
  authorize("admin", "doctor", "patient"),
  getPatientMedicalHistory
);

// Add medical history for patient (only admin or doctor)
router.post(
  "/medical-history/add/:patientId",
  authorize("admin", "doctor"),
  addMedicalHistory
);

module.exports = router;