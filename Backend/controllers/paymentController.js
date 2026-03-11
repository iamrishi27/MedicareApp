const Payment = require("../models/Payment");
const Appointment = require("../models/Appointment");
const PDFDocument = require("pdfkit");


exports.makePayment = async (req, res) => {
  try {
    const { appointmentId, amount, method } = req.body;

    // Validate required fields
    if (!appointmentId || !amount || !method) {
      return res.status(400).json({
        success: false,
        message: "Appointment ID, amount, and method are required",
      });
    }

    // Find appointment
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    // Check if already paid
    if (appointment.status === "paid") {
      return res.status(400).json({
        success: false,
        message: "Appointment already paid",
      });
    }


   // Check for existing pending/completed payment
const existingPayment = await Payment.findOne({
  appointment: appointmentId,
  status: { $in: ["pending", "completed"] },
});

if (existingPayment) {
  return res.status(200).json({
    success: false,
    alreadyExists: true,
    message: "Payment already initiated",
    data: existingPayment,
  });
}

    // Create payment with status pending
    const payment = await Payment.create({
      appointment: appointmentId,
      amount,
      method,
      status: "pending",
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Payment initiated",
      data: payment,
    });
  } catch (error) {
    console.error("❌ makePayment error:", error);
    res.status(500).json({
      success: false,
      message: "Payment creation failed",
    });
  }
};

//
// 🔹 STEP 2: Confirm Payment (mark as completed)
//
exports.confirmPayment = async (req, res) => {
  try {
    const { paymentId, transactionId } = req.body;

    // Validate
    if (!paymentId || !transactionId) {
      return res.status(400).json({
        success: false,
        message: "Payment ID and transaction ID are required",
      });
    }

    // Find payment
    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    if (payment.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Payment already completed",
      });
    }

    // Update payment
    payment.status = "completed";
    payment.transactionId = transactionId;
    await payment.save();

    // Update appointment
    const appointment = await Appointment.findById(payment.appointment);
    if (appointment) {
      appointment.status = "paid";
      appointment.payment = payment._id;
      await appointment.save();
    }

    res.json({
      success: true,
      message: "Payment successful",
      data: payment,
    });
  } catch (error) {
    console.error("❌ confirmPayment error:", error);
    res.status(500).json({
      success: false,
      message: "Payment confirmation failed",
    });
  }
};

//
// 🔹 STEP 3: Mark Payment Failed
//
exports.failPayment = async (req, res) => {
  try {
    const { paymentId } = req.body;

    if (!paymentId) {
      return res.status(400).json({
        success: false,
        message: "Payment ID is required",
      });
    }

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    payment.status = "failed";
    await payment.save();

    res.json({
      success: true,
      message: "Payment marked as failed",
    });
  } catch (error) {
    console.error("❌ failPayment error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to mark payment as failed",
    });
  }
};

//
// 🔹 STEP 4: Get Payment Receipt
//
exports.getPaymentReceipt = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate({
      path: "appointment",
      populate: ["patient", "doctor"],
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    res.json({
      success: true,
      data: payment,
    });
  } catch (error) {
    console.error("❌ getPaymentReceipt error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch receipt",
    });
  }
};

//
// 🔹 STEP 5: Download PDF Receipt
//
exports.downloadReceipt = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate({
      path: "appointment",
      populate: ["patient", "doctor"],
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=receipt_${payment._id}.pdf`
    );

    doc.pipe(res);

    doc.fontSize(20).text("Medical Appointment Receipt", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Receipt ID: ${payment._id}`);
    doc.text(`Date: ${new Date(payment.createdAt).toLocaleString()}`);
    doc.text(`Status: ${payment.status}`);
    doc.text(`Amount: ₹${payment.amount}`);
    doc.moveDown();

    doc.text("Appointment Details:");
    doc.text(`Patient: ${payment.appointment.patient?.name}`);
    doc.text(`Doctor: ${payment.appointment.doctor?.name}`);
    doc.text(
      `Date: ${new Date(payment.appointment.date).toLocaleDateString()}`
    );
    doc.text(`Time: ${payment.appointment.time}`);
    doc.moveDown();

    doc.text("Thank you for using our service!", { align: "center" });

    doc.end();
  } catch (error) {
    console.error("❌ downloadReceipt error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to download receipt",
    });
  }
};

//
// 🔹 STEP 6: Get Payment by Appointment ID
//
// exports.getPaymentByAppointment = async (req, res) => {
//   const { appointmentId } = req.params;

//   try {
//     const payment = await Payment.findOne({ appointment: appointmentId });
//     if (!payment) {
//       return res.status(404).json({ success: false, message: "Payment not found" });
//     }

//     res.json({ success: true, data: payment });
//   } catch (error) {
//     console.error("❌ getPaymentByAppointment error:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// exports.getPaymentByAppointment = async (req, res) => {
//   const { appointmentId } = req.params;

//   try {
//     const payment = await Payment.findOne({ appointment: appointmentId });
//     // Return 200 even if no payment exists
//     return res.json({ success: !!payment, data: payment || null, message: payment ? "Payment found" : "Payment not found" });
//   } catch (error) {
//     console.error("❌ getPaymentByAppointment error:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

exports.getPaymentByAppointment = async (req, res) => {
  const { appointmentId } = req.params;

  try {
    const payment = await Payment.findOne({ appointment: appointmentId });

    if (payment && payment.status === "pending") {
      payment.status = "completed";
      payment.transactionId = "AUTO_TXN_" + Date.now();
      await payment.save();

      const appointment = await Appointment.findById(payment.appointment);
      if (appointment) {
        appointment.status = "paid";
        appointment.payment = payment._id;
        await appointment.save();
      }
    }

    return res.json({
      success: !!payment,
      data: payment || null,
      message: payment ? "Payment found" : "Payment not found",
    });
  } catch (error) {
    console.error("❌ getPaymentByAppointment error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};