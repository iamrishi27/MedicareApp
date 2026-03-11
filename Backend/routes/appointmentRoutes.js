const express = require("express");
const router = express.Router();

const {
  createAppointment,
  getAppointments,
  updateAppointment,
  deleteAppointment,
  approveAppointment,
  rejectAppointment,
  getAppointmentById ,
} = require("../controllers/appointmentController");

const { protect, authorize } = require("../middleware/authMiddleware");

// 🔐 Protect all routes
router.use(protect);

//
// 📌 Get appointments
//
router.get("/", getAppointments);

//
// 📌 Create appointment (Patient only)
//
router.post("/", authorize("patient"), createAppointment);

//
// 📌 Update (Admin / Doctor)
//
router.put("/:id", authorize("admin", "doctor"), updateAppointment);

//
// 📌 Delete (Admin only)
//
router.delete("/:id", authorize("admin"), deleteAppointment);

//
// ✅ Approve
//
router.put("/:id/approve", authorize("doctor", "admin"), approveAppointment);

//
// ❌ Reject
//
router.put("/:id/reject", authorize("doctor", "admin"), rejectAppointment);


router.get("/:id", getAppointmentById);

module.exports = router;