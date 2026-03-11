// src/features/payments/PaymentService.js
import axios from "../../app/axiosConfig"; 

const PaymentService = {
  // 🔹 Get appointment details by ID
  getAppointment: async (appointmentId) => {
    try {
      const res = await axios.get(`/appointments/${appointmentId}`);
      if (res.data?.success) return res.data.data;
      throw new Error(res.data?.message || "Failed to fetch appointment");
    } catch (err) {
      console.error(
        " Error fetching appointment:",
        err.response?.data || err.message
      );
      throw new Error(
        err.response?.data?.message || err.message || "Failed to fetch appointment"
      );
    }
  },

  // 🔹 Make a new payment
  makePayment: async ({ appointmentId, amount, method }) => {
    try {
      console.log("PaymentService.makePayment called with:", {
        appointmentId,
        amount,
        method,
      });

      if (!appointmentId) throw new Error("Appointment ID is required");
      if (!amount || Number(amount) <= 0)
        throw new Error("Amount must be greater than 0");
      if (!method) throw new Error("Payment method is required");

      const res = await axios.post("/payments", { appointmentId, amount, method });

      console.log("💡 Payment response:", res.data);

      //  Payment created
      if (res.data?.success && res.data?.data?._id) {
        return { success: true, data: res.data.data };
      }

      //  Already exists (backend may return alreadyExists flag)
      if (res.data?.alreadyExists) {
        return {
          success: false,
          existingPaymentId: res.data?.data?._id || null,
        };
      }

      return { success: false, message: res.data?.message || "Payment failed" };
    } catch (err) {
      console.error(
        " PaymentService.makePayment error:",
        err.response?.data || err.message
      );
      return {
        success: false,
        message: err.response?.data?.message || err.message || "Payment failed",
        existingPaymentId: err.response?.data?.data?._id || null,
      };
    }
  },

  // 🔹 Get payment receipt details by payment ID
  getReceipt: async (paymentId) => {
    try {
      const res = await axios.get(`/payments/${paymentId}`);
      if (res.data?.success && res.data?.data)
        return { success: true, data: res.data.data };
      return { success: false, message: res.data?.message || "Receipt not found" };
    } catch (err) {
      console.error(
        " PaymentService.getReceipt error:",
        err.response?.data || err.message
      );
      return {
        success: false,
        message: err.response?.data?.message || err.message || "Failed to fetch receipt",
      };
    }
  },

  // 🔹 Download payment receipt as PDF
  downloadReceipt: async (paymentId) => {
    if (!paymentId) {
      console.warn(" downloadReceipt called without paymentId");
      return;
    }
    try {
      const res = await axios.get(`/payments/download/${paymentId}`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `receipt_${paymentId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      console.log("Receipt downloaded:", paymentId);
    } catch (err) {
      console.error("Error downloading receipt:", err);
      alert("Failed to download receipt");
    }
  },

  // 🔹 Confirm payment
  confirmPayment: async ({ paymentId, transactionId }) => {
    try {
      if (!paymentId) throw new Error("Payment ID is required");
      if (!transactionId) throw new Error("Transaction ID is required");

      const res = await axios.put(`/payments/${paymentId}/confirm`, { transactionId });
      console.log("💡 Payment confirmation response:", res.data);

      if (res.data?.success && res.data?.data)
        return { success: true, data: res.data.data };
      return { success: false, message: res.data?.message || "Payment confirmation failed" };
    } catch (err) {
      console.error(
        " PaymentService.confirmPayment error:",
        err.response?.data || err.message
      );
      return {
        success: false,
        message: err.response?.data?.message || err.message || "Payment confirmation failed",
      };
    }
  },

  // 🔹 Mark payment as failed
  failPayment: async (paymentId) => {
    try {
      if (!paymentId) throw new Error("Payment ID is required");

      const res = await axios.post("/payments/fail", { paymentId });
      console.log("💡 Payment fail response:", res.data);

      if (res.data?.success) return { success: true };
      return { success: false, message: res.data?.message || "Failed to mark payment as failed" };
    } catch (err) {
      console.error(
        " PaymentService.failPayment error:",
        err.response?.data || err.message
      );
      return {
        success: false,
        message: err.response?.data?.message || err.message || "Failed to mark payment as failed",
      };
    }
  },

  // 🔹 Get payment by appointment ID
  getAppointmentPayment: async (appointmentId) => {
    // 🔹 Validate appointmentId
    if (!appointmentId) {
      return { success: false, data: null, message: "Appointment ID is required" };
    }

    try {
      // 🔹 Call backend API
      const res = await axios.get(`/payments/appointment/${appointmentId}`);

      // Payment found
      if (res.data?.success && res.data?.data) {
        return { success: true, data: res.data.data };
      }

      // 🔹 Payment not found but backend responded 200
      return { success: false, data: null, message: res.data?.message || "Payment not found" };
    } catch (err) {
      // 🔹 Handle 404 as normal (payment not created yet)
      if (err.response?.status === 404) {
        return { success: false, data: null, message: "Payment not found" };
      }

      // 🔹 Other errors
      console.error(
        " PaymentService.getAppointmentPayment error:",
        err.response?.data || err.message
      );
      return {
        success: false,
        data: null,
        message: err.response?.data?.message || err.message || "Payment fetch failed",
      };
    }
  },
};

export default PaymentService;