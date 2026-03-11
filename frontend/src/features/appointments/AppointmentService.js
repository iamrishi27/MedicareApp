import axios from "../../app/axiosConfig";

const API_URL = "/appointments";

const AppointmentService = {
  // Get all appointments (optionally by patient ID)
  getAppointments: async (patientId = null) => {
    try {
      let url = API_URL;
      if (patientId) url = `${API_URL}/patient/${patientId}`;

      const res = await axios.get(url);
      if (!res.data?.success) return res.data;

      // Normalize payment field: store payment ID and payment status
      const dataWithPayment = res.data.data.map((appt) => {
        let paymentId = null;
        let paymentStatus = null;

        if (appt.payment) {
          if (typeof appt.payment === "object") {
            paymentId = appt.payment._id || null;
            paymentStatus = appt.payment.status || null; 
          } else {
            paymentId = appt.payment;
            paymentStatus = "pending";
          }
        }

        return { ...appt, payment: paymentId, paymentStatus };
      });

      return dataWithPayment;
    } catch (error) {
      console.error(" Error fetching appointments:", error);
      throw error;
    }
  },

  // Get single appointment by ID
  getAppointmentById: async (id) => {
    try {
      const res = await axios.get(`${API_URL}/${id}`);
      if (!res.data?.success) return res.data;

      const appt = res.data.data;

      // Normalize payment
      let paymentId = null;
      let paymentStatus = null;

      if (appt.payment) {
        if (typeof appt.payment === "object") {
          paymentId = appt.payment._id || null;
          paymentStatus = appt.payment.status || null;
        } else {
          paymentId = appt.payment;
          paymentStatus = "pending";
        }
      }

      return { ...appt, payment: paymentId, paymentStatus };
    } catch (error) {
      console.error(" Error fetching appointment by ID:", error);
      throw error;
    }
  },

  //  Book a new appointment (Patient)
  bookAppointment: async (appointmentData) => {
    try {
      const res = await axios.post(API_URL, appointmentData);
      if (res.data?.success) return res.data.data;
      return res.data;
    } catch (error) {
      console.error(" Error booking appointment:", error);
      throw error;
    }
  },

  //  Approve appointment (Doctor/Admin)
  approveAppointment: async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}/approve`);
      if (res.data?.success) return res.data.data;
      return res.data;
    } catch (error) {
      console.error(" Error approving appointment:", error);
      throw error;
    }
  },

  //  Reject appointment (Doctor/Admin)
  rejectAppointment: async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}/reject`);
      if (res.data?.success) return res.data.data;
      return res.data;
    } catch (error) {
      console.error(" Error rejecting appointment:", error);
      throw error;
    }
  },

  //  Update appointment
  updateAppointment: async (id, data) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, data);
      if (res.data?.success) return res.data.data;
      return res.data;
    } catch (error) {
      console.error(" Error updating appointment:", error);
      throw error;
    }
  },

  // Delete appointment
  deleteAppointment: async (id) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      return res.data;
    } catch (error) {
      console.error(" Error deleting appointment:", error);
      throw error;
    }
  },
};

export default AppointmentService;