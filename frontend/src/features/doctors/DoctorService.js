import axios from "../../app/axiosConfig";

const DoctorService = {
  // ================== Doctor CRUD ==================

  getAllDoctors: async () => {
    try {
      const res = await axios.get("/doctors");
      return res.data;
    } catch (err) {
      console.error("[DoctorService] getAllDoctors error:", err.response?.data || err.message);
      throw err;
    }
  },

  // 🔹 Fetch doctor by ID
  getDoctorById: async (doctorId) => {
    try {
      const res = await axios.get(`/doctors/${doctorId}`);
      return res.data;
    } catch (err) {
      console.error("[DoctorService] getDoctorById error:", err.response?.data || err.message);
      throw err;
    }
  },

  // 🔹 Update doctor profile (admin or same doctor)
  updateDoctor: async (doctorId, formData) => {
    try {
      const res = await axios.put(
        `/doctors/${doctorId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } } // handle experience/fees and photo
      );
      return res.data;
    } catch (err) {
      console.error("[DoctorService] updateDoctor error:", err.response?.data || err.message);
      throw err;
    }
  },

  // 🔹 Delete doctor (admin only)
  deleteDoctor: async (doctorId) => {
    try {
      const res = await axios.delete(`/doctors/${doctorId}`);
      return res.data;
    } catch (err) {
      console.error("[DoctorService] deleteDoctor error:", err.response?.data || err.message);
      throw err;
    }
  },

  // ================== Medical History ==================

  // 🔹 Get medical history of a doctor
  getDoctorMedicalHistory: async (doctorId) => {
    try {
      const res = await axios.get(`/doctors/medical-history/${doctorId}`);
      return res.data;
    } catch (err) {
      console.error("[DoctorService] getDoctorMedicalHistory error:", err.response?.data || err.message);
      throw err;
    }
  },

  // 🔹 Add a medical history entry for a patient (doctor/admin only)
  addMedicalHistory: async (patientId, data) => {
    try {
      const res = await axios.post(`/doctors/medical-history/add/${patientId}`, data);
      return res.data;
    } catch (err) {
      console.error("[DoctorService] addMedicalHistory error:", err.response?.data || err.message);
      throw err;
    }
  },

  // 🔹 Update a medical history entry (doctor/admin only)
  updateMedicalHistory: async (patientId, historyId, data) => {
    try {
      const res = await axios.put(`/doctors/medical-history/update/${patientId}/${historyId}`, data);
      return res.data;
    } catch (err) {
      console.error("[DoctorService] updateMedicalHistory error:", err.response?.data || err.message);
      throw err;
    }
  },

  // 🔹 Delete a medical history entry (doctor/admin only)
  deleteMedicalHistory: async (patientId, historyId) => {
    try {
      const res = await axios.delete(`/doctors/medical-history/delete/${patientId}/${historyId}`);
      return res.data;
    } catch (err) {
      console.error("[DoctorService] deleteMedicalHistory error:", err.response?.data || err.message);
      throw err;
    }
  },
};

export default DoctorService;