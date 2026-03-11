import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import AppointmentService from "./AppointmentService";
import PaymentService from "../payments/PaymentService";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/ui/Loader";
import "../../styles/AppointmentList.css";

const AppointmentList = () => {
  const { user } = useSelector((state) => state.auth);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        let data;
        if (user.role === "patient") {
          data = await AppointmentService.getAppointments(); // only own
        } else if (user.role === "doctor") {
          data = await AppointmentService.getAppointments(); // only doctor
        } else {
          data = await AppointmentService.getAppointments(); // admin sees all
        }
        setAppointments(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch appointments.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user.role]);

  const handleApprove = async (id) => {
    try {
      await AppointmentService.approveAppointment(id);
      setAppointments((prev) =>
        prev.map((a) => (a._id === id ? { ...a, status: "approved" } : a))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to approve appointment.");
    }
  };

  const handleReject = async (id) => {
    try {
      await AppointmentService.rejectAppointment(id);
      setAppointments((prev) =>
        prev.map((a) => (a._id === id ? { ...a, status: "rejected" } : a))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to reject appointment.");
    }
  };

  const handlePay = (appointmentId) => {
    navigate(`/payment/${appointmentId}`);
  };

  if (loading) return <Loader />;
  if (error) return <p className="appointment-error">{error}</p>;

  return (
    <div className="appointment-list-container">
      <h1>Appointments</h1>
      <table className="appointment-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Fee</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan="8">No appointments found.</td>
            </tr>
          ) : (
            appointments.map((a) => {
              const payment = a.payment; // if you populate payment in backend
              const isPatient = user.role === "patient";
              const isDoctorOrAdmin =
                user.role === "doctor" || user.role === "admin";

              return (
                <tr key={a._id}>
                  <td>{a.patient?.name}</td>
                  <td>{a.doctor?.name}</td>
                  <td>{new Date(a.date).toLocaleDateString()}</td>
                  <td>{a.time}</td>
                  <td>₹{a.fee}</td>
                  <td>{payment ? "Paid" : isPatient && a.status==="approved" ? <button onClick={() => handlePay(a._id)}>Pay</button> : "Pending"}</td>
                  <td>{a.status.charAt(0).toUpperCase() + a.status.slice(1)}</td>
                  <td>
                    {isDoctorOrAdmin && a.status === "pending" && (
                      <>
                        <button onClick={() => handleApprove(a._id)}>Approve</button>
                        <button onClick={() => handleReject(a._id)}>Reject</button>
                      </>
                    )}
                    {isPatient && !payment && a.status === "approved" && (
                      <button onClick={() => handlePay(a._id)}>Pay</button>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentList;