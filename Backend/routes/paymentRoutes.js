const express = require("express");
const router = express.Router();

const {
  makePayment,
  confirmPayment,
  failPayment,
  getPaymentReceipt,
  downloadReceipt,
  getPaymentByAppointment, 
} = require("../controllers/paymentController");

const { protect } = require("../middleware/authMiddleware");


router.use(protect);

// Payment routes
router.post("/", makePayment); 
router.post("/confirm", confirmPayment); 
router.post("/fail", failPayment); 
router.get("/:id", getPaymentReceipt); 
router.get("/download/:id", downloadReceipt); 




router.get("/appointment/:appointmentId", getPaymentByAppointment);


router.put("/:id/confirm", async (req, res, next) => {
  req.body.paymentId = req.params.id; 
  next();
}, confirmPayment);

module.exports = router;