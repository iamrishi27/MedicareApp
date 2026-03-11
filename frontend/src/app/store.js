// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import doctorSlice from "../features/doctors/DoctorService";
import patientSlice from "../features/patients/PatientService";
import appointmentSlice from "../features/appointments/AppointmentService";
import paymentSlice from "../features/payments/PaymentService";
import reportSlice from "../features/reports/ReportService";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorSlice,
    patients: patientSlice,
    appointments: appointmentSlice,
    payments: paymentSlice,
    reports: reportSlice,
  },
  devTools: import.meta.env.MODE !== "production", 
});

export default store;