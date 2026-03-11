import axios from "../../app/axiosConfig";

const AdminService = {
  /* ===================== USERS ===================== */

  getAllUsers: async () => {
    try {
      const response = await axios.get("/users"); // backend route
      return response.data; // return array of users
    } catch (err) {
      console.error(
        "❌ Error fetching users:",
        err.response?.data || err.message
      );
      throw err; 
    }
  },

  deleteUser: async (userId) => {
    try {
      const response = await axios.delete(`/users/${userId}`);
      return response.data; 
    } catch (err) {
      console.error(
        "❌ Error deleting user:",
        err.response?.data || err.message
      );
      throw err;
    }
  },

  updateUser: async (userId, userData) => {
    try {
      const response = await axios.put(`/users/${userId}`, userData);
      return response.data; 
    } catch (err) {
      console.error(
        "❌ Error updating user:",
        err.response?.data || err.message
      );
      throw err;
    }
  },

  /* ===================== DOCTORS ===================== */
  getAllDoctors: async () => {
    try {
      const response = await axios.get("/doctors");
      return response.data; // array of doctors
    } catch (err) {
      console.error(
        "❌ Error fetching doctors:",
        err.response?.data || err.message
      );
      throw err;
    }
  },

  deleteDoctor: async (doctorId) => {
    try {
      const response = await axios.delete(`/doctors/${doctorId}`);
      return response.data;
    } catch (err) {
      console.error(
        "❌ Error deleting doctor:",
        err.response?.data || err.message
      );
      throw err;
    }
  },


  updateDoctor: async (doctorId, doctorData) => {
    try {
      const response = await axios.put(`/doctors/${doctorId}`, doctorData);
      return response.data; 
    } catch (err) {
      console.error(
        "❌ Error updating doctor:",
        err.response?.data || err.message
      );
      throw err;
    }
  },

  /* ===================== PATIENTS ===================== */

  getAllPatients: async () => {
    try {
      const response = await axios.get("/patients");
      return response.data; 
    } catch (err) {
      console.error(
        "❌ Error fetching patients:",
        err.response?.data || err.message
      );
      throw err;
    }
  },

 
  deletePatient: async (patientId) => {
    try {
      const response = await axios.delete(`/patients/${patientId}`);
      return response.data;
    } catch (err) {
      console.error(
        "❌ Error deleting patient:",
        err.response?.data || err.message
      );
      throw err;
    }
  },


  updatePatient: async (patientId, patientData) => {
    try {
      const response = await axios.put(`/patients/${patientId}`, patientData);
      return response.data; 
    } catch (err) {
      console.error(
        "❌ Error updating patient:",
        err.response?.data || err.message
      );
      throw err;
    }
  },
};

export default AdminService;