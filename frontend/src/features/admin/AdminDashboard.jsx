import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import DoctorService from "../doctors/DoctorService";
import PatientService from "../patients/PatientService";
import AppointmentService from "../appointments/AppointmentService";

import "../../styles/AdminDashboard.css";

const AdminDashboard = () => {
  // 🔹 Get logged-in user from Redux
  const { user } = useSelector((state) => state.auth);

  // 🔹 Dashboard stats state
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    approvedAppointments: 0,
    pendingAppointments: 0,
    rejectedAppointments: 0,
    totalFees: 0,
    appointments: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dashboard data based on role

  useEffect(() => {
    if (!user) return;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        let doctors = [];
        let patients = [];
        let appointments = [];

        const role = user.role?.toLowerCase();

        // 🔹 Admin sees all doctors, patients, appointments
        if (role === "admin") {
          doctors = (await DoctorService.getAllDoctors()) || [];
          patients = (await PatientService.getAllPatients()) || [];
          appointments = (await AppointmentService.getAppointments()) || [];
        }

        // 🔹 Doctor sees only own appointments and relevant patients
        if (role === "doctor") {
          const allAppointments = (await AppointmentService.getAppointments()) || [];
          appointments = allAppointments.filter(
            (a) => a.doctor?._id === user._id
          );

          const allPatients = (await PatientService.getAllPatients()) || [];
          patients = allPatients.filter((p) =>
            appointments.some((a) => a.patient?._id === p._id)
          );
        }

        // 🔹 Patient sees only their own appointments
        if (role === "patient") {
          const allAppointments = (await AppointmentService.getAppointments()) || [];
          appointments = allAppointments.filter(
            (a) => a.patient?._id === user._id
          );
          patients = [user]; // only self
        }

        // 🔹 Compute appointment stats
        const totalAppointments = appointments.length;
        const approvedAppointments = appointments.filter(a => a.status === "approved").length;
        const pendingAppointments = appointments.filter(a => a.status === "pending").length;
        const rejectedAppointments = appointments.filter(a => a.status === "rejected").length;

        // 🔹 Compute total fees (only paid)
        const totalFees = appointments
          .filter(a => a.status === "paid")
          .reduce((sum, a) => sum + (a.fee || 0), 0);

        // 🔹 Set dashboard stats
        setStats({
          totalDoctors: doctors.length,
          totalPatients: patients.length,
          totalAppointments,
          approvedAppointments,
          pendingAppointments,
          rejectedAppointments,
          totalFees,
          appointments,
        });

      } catch (err) {
        console.error("❌ Dashboard Error:", err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  const role = user?.role?.toLowerCase();

  if (loading) return <p className="loading-text">Loading dashboard...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="dashboard-container">
      {/* ================= HEADER ================= */}
      <h2 className="dashboard-title">
        {role?.charAt(0).toUpperCase() + role?.slice(1)} Dashboard
      </h2>
      <p className="user-name">
        Welcome, <strong>{user?.name}</strong>
      </p>

      {/* ================= STATS GRID ================= */}
      <div className="stats-grid">
        {role !== "patient" && (
          <div className="stat-card">Total Doctors: {stats.totalDoctors}</div>
        )}
        <div className="stat-card">Total Patients: {stats.totalPatients}</div>
        <div className="stat-card">Total Appointments: {stats.totalAppointments}</div>
        <div className="stat-card approved">Approved: {stats.approvedAppointments}</div>
        <div className="stat-card pending">Pending: {stats.pendingAppointments}</div>
        <div className="stat-card rejected">Rejected: {stats.rejectedAppointments}</div>
        <div className="stat-card revenue">Total Fees: ₹{stats.totalFees}</div>
      </div>

      {/* ================= APPOINTMENTS LIST (Admin only) ================= */}
      {role === "admin" && (
        <>
          <h3 className="section-title">Appointments</h3>
          {stats.appointments.length > 0 ? (
            <div className="appointments-list">
              {stats.appointments.map((a) => (
                <div key={a._id} className="appointment-card">
                  <p><strong>Patient:</strong> {a.patient?.name || "N/A"}</p>
                  <p><strong>Doctor:</strong> {a.doctor?.name || "N/A"}</p>
                  <p><strong>Date:</strong> {new Date(a.date).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> {a.status}</p>
                  <p><strong>Fees Paid:</strong> ₹{a.status === "paid" ? (a.fee || 0) : 0}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No appointments found.</p>
          )}
        </>
      )}
    </div>
  );
};

export default AdminDashboard;