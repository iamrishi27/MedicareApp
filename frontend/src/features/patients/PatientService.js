import axios from "../../app/axiosConfig";

const PatientService = {
  // ================== Get all patients (Admin/Doctor) ==================
  getAllPatients: async () => {
    try {
      const res = await axios.get("/patients");
      // Always return array
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      console.error("Error fetching all patients:", err.response?.data || err.message);
      throw new Error(err.response?.data?.message || "Failed to fetch patients");
    }
  },

  // ================== Get patient by ID ==================
  getPatientById: async (id) => {
    try {
      const res = await axios.get(`/patients/${id}`);
      return res.data || null;
    } catch (err) {
      console.error(`Error fetching patient ${id}:`, err.response?.data || err.message);
      throw new Error(err.response?.data?.message || `Failed to fetch patient ${id}`);
    }
  },

  // ================== Get patient medical history ==================
  getPatientHistory: async (patientId) => {
    try {
      const res = await axios.get(`/patients/${patientId}/history`);
      // Always return array
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      console.error(`Error fetching history for patient ${patientId}:`, err.response?.data || err.message);
      throw new Error(err.response?.data?.message || `Failed to fetch history for patient ${patientId}`);
    }
  },

  // ================== Add patient medical history (Doctor/Admin only) ==================
  addPatientHistory: async (patientId, payload) => {
    try {
      const res = await axios.post(`/patients/${patientId}/history`, payload);
      // Return added history object for UI updates
      return res.data || { message: "History added", history: null };
    } catch (err) {
      console.error(`Error adding history for patient ${patientId}:`, err.response?.data || err.message);
      throw new Error(err.response?.data?.message || `Failed to add history for patient ${patientId}`);
    }
  },

  // ================== Update patient info ==================
  updatePatient: async (id, payload) => {
    try {
      const res = await axios.put(`/patients/${id}`, payload);
      return res.data || null;
    } catch (err) {
      console.error(`Error updating patient ${id}:`, err.response?.data || err.message);
      throw new Error(err.response?.data?.message || `Failed to update patient ${id}`);
    }
  },

  // ================== Delete patient (Admin only) ==================
  deletePatient: async (id) => {
    try {
      const res = await axios.delete(`/patients/${id}`);
      return res.data || { message: "Patient deleted" };
    } catch (err) {
      console.error(`Error deleting patient ${id}:`, err.response?.data || err.message);
      throw new Error(err.response?.data?.message || `Failed to delete patient ${id}`);
    }
  },
};

export default PatientService;