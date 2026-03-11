import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import DoctorCard from "../common/DoctorCard";
import PatientCard from "../common/PatientCard";

import DoctorService from "../../features/doctors/DoctorService";
import PatientService from "../../features/patients/PatientService";
import AppointmentService from "../../features/appointments/AppointmentService";

import {
  FaCalendarAlt,
  FaClock,
  FaUserMd,
  FaHospital,
  FaRupeeSign,
  FaStethoscope,
  FaSyringe,
  FaThermometerHalf,
  FaBandAid,
} from "react-icons/fa";

import "../../styles/Home.css";
import MedicalBanner from "../../assets/medical (1) (1).png";

const Home = () => {
  const { user } = useSelector((state) => state.auth);

  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [loadingPatients, setLoadingPatients] = useState(true);
  const [loadingAppointments, setLoadingAppointments] = useState(true);

  const [currentTip, setCurrentTip] = useState(0);
  const [healthTips] = useState([
    "Drink 2L of water daily 💧",
    "Regular checkups prevent diseases 🏥",
    "Wear masks in flu season 😷",
    "Eat fruits & vegetables daily 🍎🥦",
  ]);

  const medicalIcons = [
    <FaStethoscope key="stethoscope" />,
    <FaSyringe key="syringe" />,
    <FaThermometerHalf key="thermometer" />,
    <FaBandAid key="bandage" />,
    <FaUserMd key="doctor" />,
  ];

  // ================================
  // FETCH DATA
  // ================================
  useEffect(() => {
    if (!user) return;

    // Fetch Doctors
    if (user.role.toLowerCase() === "patient" || user.role.toLowerCase() === "admin") {
      DoctorService.getAllDoctors()
        .then(setDoctors)
        .catch(console.error)
        .finally(() => setLoadingDoctors(false));
    }

    // Fetch Patients
    if (user.role.toLowerCase() === "doctor" || user.role.toLowerCase() === "admin") {
      PatientService.getAllPatients()
        .then(setPatients)
        .catch(console.error)
        .finally(() => setLoadingPatients(false));
    }

    // Fetch Appointments
    const fetchAppointments = async () => {
      try {
        setLoadingAppointments(true);
        const data = await AppointmentService.getAppointments();
        const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setAppointments(sorted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingAppointments(false);
      }
    };
    fetchAppointments();

    // Health tip rotation
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % healthTips.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [user]);

  if (!user) {
    return (
      <div className="home-login-message">
        <p>Please login to view content.</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* ================= HERO BANNER ================= */}
      <div className="home-banner">
        <img src={MedicalBanner} alt="Medical Banner" className="banner-image" />
        <div className="banner-overlay">
          <h1>Welcome, <span>{user.name}</span></h1>
          <p className="role-badge">{user.role.toUpperCase()}</p>
        </div>
      </div>

      {/* ================= HEALTH TIP ================= */}
      <div className="health-tip">
        <p>{healthTips[currentTip]}</p>
      </div>

      {/* ================= DOCTORS SECTION ================= */}
      {(user.role.toLowerCase() === "patient" || user.role.toLowerCase() === "admin") && (
        <div className="section-box">
          <h3>Available Doctors</h3>
          <div className="cards-grid">
            {loadingDoctors ? <div className="spinner"></div> : doctors.map((d) => <DoctorCard key={d._id} doctor={d} />)}
          </div>
        </div>
      )}

      {/* ================= PATIENTS SECTION ================= */}
      {(user.role.toLowerCase() === "doctor" || user.role.toLowerCase() === "admin") && (
        <div className="section-box">
          <h3>Patients</h3>
          <div className="cards-grid">
            {loadingPatients ? <div className="spinner"></div> : patients.map((p) => <PatientCard key={p._id} patient={p} />)}
          </div>
        </div>
      )}

      {/* ================= APPOINTMENTS MARQUEE ================= */}
      <div className="section-box">
        <h3>Recent Appointments</h3>
        {loadingAppointments ? (
          <div className="spinner"></div>
        ) : appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <div className="appointments-marquee">
            <div className="appointments-marquee-inner">
              {appointments.map((appt) => (
                <div className="appointment-card" key={appt._id}>
                  <div className="appointment-row">
                    <FaUserMd /> <strong>Doctor:</strong> {appt.doctor?.name || appt.doctor}
                  </div>
                  <div className="appointment-row">
                    <FaHospital /> <strong>Patient:</strong> {appt.patient?.name || appt.patient}
                  </div>
                  <div className="appointment-row">
                    <FaCalendarAlt /> <strong>Date:</strong> {new Date(appt.date).toLocaleDateString()}
                  </div>
                  <div className="appointment-row">
                    <FaClock /> <strong>Time:</strong> {appt.time}
                  </div>
                  <div className="appointment-row">
                    <FaRupeeSign /> <strong>Fee:</strong> ₹{appt.fee}
                  </div>
                  <div className="appointment-status">
                    Status: <span className={appt.paymentStatus === "success" ? "paid-status" : "pending-status"}>
                      {appt.paymentStatus === "success" ? "Paid" : "Pending"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ================= MEDICAL EQUIPMENT ANIMATION ================= */}
      <div className="equipment-container">
        {medicalIcons.map((icon, index) => (
          <div key={index} className="equipment-icon" style={{ left: `${10 + index * 15}%`, animationDelay: `${index * 1}s` }}>
            {icon}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;