import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import AppointmentService from "./AppointmentService";
import PaymentService from "../payments/PaymentService";
import Button from "../../components/ui/Button";
import "../../styles/AppointmentList.css";

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  // 🔹 Fetch appointments on mount
  useEffect(() => {
    fetchAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 🔹 Fetch appointments with real payment status
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      let data = [];

      // Patient sees only their appointments
      if (user.role === "patient") {
        data = await AppointmentService.getAppointments(user.id);
      } else {
        data = await AppointmentService.getAppointments();
      }

      // 🔹 Fetch payment info for each appointment
      const updatedData = await Promise.all(
        data.map(async (appt) => {
          let paymentId = null;
          let paymentStatus = null;

          try {
            const paymentRes = await PaymentService.getAppointmentPayment(appt._id);

            if (paymentRes.success && paymentRes.data) {
              paymentId = paymentRes.data._id;
              paymentStatus = paymentRes.data.status; // pending / completed / failed
            }
          } catch (err) {
            console.error("Error fetching payment for appointment:", appt._id, err);
          }

          return {
            ...appt,
            payment: paymentId,
            paymentStatus: paymentStatus,
          };
        })
      );

      setAppointments(updatedData);
    } catch (err) {
      console.error("Error fetching appointments:", err);
      setError("Failed to fetch appointments.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Approve appointment (doctor)
  const handleApprove = async (id) => {
    try {
      await AppointmentService.approveAppointment(id);
      setAppointments((prev) =>
        prev.map((appt) => (appt._id === id ? { ...appt, status: "approved" } : appt))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to approve appointment");
    }
  };

  // 🔹 Reject appointment (doctor)
  const handleReject = async (id) => {
    try {
      await AppointmentService.rejectAppointment(id);
      setAppointments((prev) =>
        prev.map((appt) => (appt._id === id ? { ...appt, status: "rejected" } : appt))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to reject appointment");
    }
  };

  // 🔹 Pay appointment (patient)
  const handlePay = (appointmentId) => {
    navigate(`/appointments/${appointmentId}/pay`);
  };

  // 🔹 View receipt (patient)
  const handleViewReceipt = (paymentId) => {
    if (!paymentId) {
      alert("Payment ID not found for this appointment");
      return;
    }
    navigate(`/receipt/${paymentId}`);
  };

  // 🔹 Loading / error
  if (loading) return <p className="status-message">Loading appointments...</p>;
  if (error) return <p className="status-message error">{error}</p>;

  return (
    <div className="appointments-container">
      <h2 className="page-title">Appointments</h2>

      {appointments.length === 0 ? (
        <p className="status-message">No appointments found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="appointments-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Fee</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id}>
                  <td>{appt.patient?.name || "N/A"}</td>
                  <td>{appt.doctor?.name || "N/A"}</td>
                  <td>{appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}</td>
                  <td>{appt.time || "N/A"}</td>
                  <td>₹{appt.fee || 0}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        appt.paymentStatus?.toLowerCase() === "completed"
                          ? "paid"
                          : appt.paymentStatus?.toLowerCase() || appt.status?.toLowerCase()
                      }`}
                    >
                      {appt.paymentStatus?.toLowerCase() === "completed"
                        ? "paid"
                        : appt.paymentStatus?.toLowerCase() || appt.status || "N/A"}
                    </span>
                  </td>
                  <td>
                    {/* ================== Patient Actions ================== */}
                    {user.role === "patient" && appt.status === "approved" && !appt.payment && (
                      <Button color="blue" onClick={() => handlePay(appt._id)}>
                        Pay
                      </Button>
                    )}

                    {user.role === "patient" && appt.payment && (
                      <Button color="green" onClick={() => handleViewReceipt(appt.payment)}>
                        View Receipt
                      </Button>
                    )}

                    {/* ================== Doctor Actions ================== */}
                    {user.role === "doctor" && appt.status === "pending" && (
                      <div className="action-buttons">
                        <Button color="green" onClick={() => handleApprove(appt._id)}>
                          Approve
                        </Button>
                        <Button color="red" onClick={() => handleReject(appt._id)}>
                          Reject
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AppointmentList;