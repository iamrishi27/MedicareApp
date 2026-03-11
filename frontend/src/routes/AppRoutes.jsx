import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ProtectedRoute from "../components/layout/ProtectedRoute";

// ================== Auth Pages ==================
const Login = lazy(() => import("../features/auth/Login"));
const Register = lazy(() => import("../features/auth/Register"));
const GoogleLogin = lazy(() => import("../features/auth/GoogleLogin"));

// ================== Common/Home ==================
const Home = lazy(() => import("../components/common/Home"));

// ================== Dashboard ==================
const Dashboard = lazy(() => import("../features/admin/AdminDashboard"));

// ================== Doctor ==================
const DoctorList = lazy(() => import("../features/doctors/DoctorList"));
const DoctorProfile = lazy(() => import("../features/profile/DoctorProfile"));
const EditProfile = lazy(() => import("../features/profile/EditProfile"));

// ================== Patient ==================
const PatientProfile = lazy(() => import("../features/profile/PatientProfile"));
const PatientHistory = lazy(() => import("../features/patients/PatientHistory"));
const PatientReport = lazy(() => import("../features/reports/PatientReport"));
const PatientList = lazy(() => import("../features/patients/PatientList"));

// ================== Appointment ==================
const AppointmentList = lazy(() => import("../features/appointments/AppointmentList"));
const BookAppointment = lazy(() => import("../features/appointments/BookAppointment"));
const ApproveAppointments = lazy(() => import("../features/appointments/ApproveAppointment"));

// ================== Payment ==================
const PaymentPage = lazy(() => import("../features/payments/PaymentPage"));
const ReceiptPage = lazy(() => import("../features/payments/ReceiptPage"));

// ================== Admin ==================
const AdminDashboard = lazy(() => import("../features/admin/AdminDashboard"));
const ManageUsers = lazy(() => import("../features/admin/ManageUsers"));
const ManageDoctors = lazy(() => import("../features/admin/ManageDoctors"));
const ManagePatients = lazy(() => import("../features/admin/ManagePatients"));

const AppRoutes = () => {
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <div style={{ textAlign: "center", marginTop: "20vh" }}>Loading...</div>;
  }

  return (
    <Suspense fallback={<div style={{ textAlign: "center", marginTop: "20vh" }}>Loading...</div>}>
      <Routes>
        {/* ================== Auth Routes ================== */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/" replace /> : <Register />}
        />
        <Route
          path="/google-login"
          element={user ? <Navigate to="/" replace /> : <GoogleLogin />}
        />

        {/* ================== Home ================== */}
        <Route
          path="/"
          element={
            user ? (
              <ProtectedRoute roles={["PATIENT", "DOCTOR", "ADMIN"]}>
                <Home />
              </ProtectedRoute>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* ================== Dashboard ================== */}
        <Route
          path="/dashboard"
          element={
            user ? (
              <ProtectedRoute roles={["PATIENT", "DOCTOR", "ADMIN"]}>
                <Dashboard />
              </ProtectedRoute>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* ================== Doctor Routes ================== */}
        <Route
          path="/doctor/:id"
          element={
            <ProtectedRoute roles={["ADMIN", "DOCTOR", "PATIENT"]}>
              <DoctorProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute roles={["PATIENT", "DOCTOR"]}>
              <EditProfile />
            </ProtectedRoute>
          }
        />

        {/* ================== Patient Routes ================== */}
        <Route
          path="/patient/profile"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <PatientProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/profile/:patientId"
          element={
            <ProtectedRoute roles={["DOCTOR", "ADMIN"]}>
              <PatientProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients"
          element={
            <ProtectedRoute roles={["DOCTOR", "ADMIN"]}>
              <PatientList />
            </ProtectedRoute>
          }
        />

        {/* ================== Patient History ================== */}
        <Route
          path="/patient/history"
          element={
            <ProtectedRoute roles={["PATIENT", "DOCTOR", "ADMIN"]}>
              <PatientHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/history/:patientId"
          element={
            <ProtectedRoute roles={["DOCTOR", "ADMIN"]}>
              <PatientHistory />
            </ProtectedRoute>
          }
        />

        {/* ================== Patient Report ================== */}
        <Route
          path="/patient/report/:patientId"
          element={
            <ProtectedRoute roles={["DOCTOR", "ADMIN"]}>
              <PatientReport />
            </ProtectedRoute>
          }
        />

        {/* ================== Appointment Routes ================== */}
        <Route
          path="/appointments"
          element={
            <ProtectedRoute roles={["PATIENT", "DOCTOR", "ADMIN"]}>
              <AppointmentList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book-appointment/:doctorId"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <BookAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments/approve"
          element={
            <ProtectedRoute roles={["DOCTOR", "ADMIN"]}>
              <ApproveAppointments />
            </ProtectedRoute>
          }
        />

        {/* ================== Payment Routes ================== */}
        <Route
          path="/appointments/:appointmentId/pay"
          element={
            <ProtectedRoute roles={["PATIENT"]}>
              <PaymentPage/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/receipt/:paymentId"
          element={
            <ProtectedRoute roles={["PATIENT", "DOCTOR"]}>
              <ReceiptPage />
            </ProtectedRoute>
          }
        />

        {/* ================== Admin Routes ================== */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-users"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-doctors"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <ManageDoctors />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-patients"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <ManagePatients />
            </ProtectedRoute>
          }
        />

        {/* ================== Catch-all Route ================== */}
        <Route
          path="*"
          element={
            user ? (
              <p style={{ textAlign: "center", marginTop: "20vh" }}>Page Not Found</p>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;