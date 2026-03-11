import React, { useEffect, useState } from "react";
import AppointmentService from "./AppointmentService";
import "../../styles/ApproveAppointment.css";

const ApproveAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await AppointmentService.getAppointments();
      console.log("All appointments from backend:", data);

      setAppointments(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch appointments.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await AppointmentService.updateAppointmentStatus(id, status);

      // Update status locally without refetching
      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === id ? { ...appt, status: status.toLowerCase() } : appt
        )
      );
    } catch (err) {
      console.error(`Failed to ${status.toLowerCase()} appointment`, err);
      alert(`Failed to ${status.toLowerCase()} appointment`);
    }
  };

  if (loading) return <p className="status-message">Loading appointments...</p>;
  if (error) return <p className="status-message error">{error}</p>;
  if (appointments.length === 0)
    return <p className="status-message">No appointments found.</p>;

  return (
    <div className="approve-appointments">
      <h2 className="page-title">Appointments</h2>

      <div className="table-wrapper">
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Time</th>
              <th>Fee</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appt) => (
              <tr key={appt._id}>
                <td>{appt.patient?.name || "N/A"}</td>
                <td>
                  {appt.date ? new Date(appt.date).toLocaleDateString() : "N/A"}
                </td>
                <td>{appt.time || "N/A"}</td>
                <td>₹{appt.fee || 500}</td>
                <td style={{ textTransform: "capitalize" }}>
                  {appt.status || "N/A"}
                </td>
                <td>
                  <div className="action-buttons">
                    {appt.status?.toLowerCase() === "pending" && (
                      <>
                        <button
                          className="approve-btn"
                          onClick={() =>
                            handleUpdateStatus(appt._id, "approved")
                          }
                        >
                          Approve
                        </button>
                        <button
                          className="reject-btn"
                          onClick={() =>
                            handleUpdateStatus(appt._id, "rejected")
                          }
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApproveAppointments;