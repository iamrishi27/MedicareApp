const Appointment = require("../models/Appointment");
const Payment = require("../models/Payment");

exports.createAppointment = async (req, res) => {
  try {
    const { doctor, date, time, fee } = req.body;

    const appointment = await Appointment.create({
      patient: req.user._id, // 🔒 secure
      doctor,
      date,
      time,
      fee,
      status: "pending",
    });

    res.status(201).json({ success: true, data: appointment });
  } catch (error) {
    console.error("Error creating appointment:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create appointment",
      error: error.message,
    });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    let filter = {};

    
    if (req.query.patientId) filter.patient = req.query.patientId;

   
    if (!req.query.patientId) {
      if (req.user.role === "doctor") filter.doctor = req.user._id;
      if (req.user.role === "patient") filter.patient = req.user._id;
    }

    const appointments = await Appointment.find(filter)
      .populate("patient", "-password")
      .populate("doctor", "-password")
      .populate("payment");

    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch appointments",
      error: error.message,
    });
  }
};

exports.getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate("patient", "-password")
      .populate("doctor", "-password")
      .populate("payment");

    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    res.json({ success: true, data: appointment });
  } catch (error) {
    console.error("Error fetching appointment:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found" });

    Object.assign(appointment, req.body);
    await appointment.save();

    res.json({ success: true, data: appointment });
  } catch (error) {
    console.error("Error updating appointment:", error);
    res.status(500).json({ success: false, message: "Failed to update appointment", error: error.message });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found" });

    await appointment.deleteOne();
    res.json({ success: true, message: "Appointment deleted" });
  } catch (error) {
    console.error("Error deleting appointment:", error);
    res.status(500).json({ success: false, message: "Failed to delete appointment", error: error.message });
  }
};

exports.approveAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found" });

    if (appointment.status !== "pending") {
      return res.status(400).json({ success: false, message: "Appointment already processed" });
    }

    appointment.status = "approved";
    await appointment.save();

    res.json({ success: true, message: "Appointment approved", data: appointment });
  } catch (error) {
    console.error("Error approving appointment:", error);
    res.status(500).json({ success: false, message: "Failed to approve appointment", error: error.message });
  }
};

exports.rejectAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found" });

    if (appointment.status !== "pending") {
      return res.status(400).json({ success: false, message: "Appointment already processed" });
    }

    appointment.status = "rejected";
    await appointment.save();

    res.json({ success: true, message: "Appointment rejected", data: appointment });
  } catch (error) {
    console.error("Error rejecting appointment:", error);
    res.status(500).json({ success: false, message: "Failed to reject appointment", error: error.message });
  }
};


exports.createPayment = async (req, res) => {
  const { appointmentId, amount, method } = req.body;

  try {
   
    const payment = await Payment.create({
      appointment: appointmentId,
      amount,
      method,
      user: req.user._id,
      status: "success",
    });

    // 2️⃣ Update appointment
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    appointment.payment = payment._id;
    appointment.status = "paid";
    await appointment.save();

    res.status(201).json({ success: true, data: payment });
  } catch (err) {
    console.error("Payment error:", err);
    res.status(500).json({ success: false, message: "Payment failed", error: err.message });
  }
};