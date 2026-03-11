// src/features/reports/ReportService.js
import axios from "../../app/axiosConfig";

const ReportService = {
  /**
   * Get complete patient report by patient ID
   */
  getPatientReport: async (patientId) => {
    try {
      const response = await axios.get(`/reports/patient/${patientId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching patient report:", error);
      throw error;
    }
  },

  /**
   * Get all patient reports (Admin)
   */
  getAllPatientReports: async () => {
    try {
      const response = await axios.get("/reports/patients");
      return response.data;
    } catch (error) {
      console.error("Error fetching all patient reports:", error);
      throw error;
    }
  },

  /**
   * Get doctor-specific report
   */
  getDoctorReport: async (doctorId) => {
    try {
      const response = await axios.get(`/reports/doctor/${doctorId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching doctor report:", error);
      throw error;
    }
  },

  /**
   * Download report as PDF/CSV (Backend should handle file generation)
   */
  downloadPatientReport: async (patientId) => {
    try {
      const response = await axios.get(`/reports/patient/${patientId}/download`, {
        responseType: "blob",
      });
      return response.data;
    } catch (error) {
      console.error("Error downloading patient report:", error);
      throw error;
    }
  },
};

export default ReportService;