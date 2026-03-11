// src/features/reports/PatientReport.jsx
import { useEffect, useState } from "react";
import ReportService from "./ReportService";
import "../../styles/PatientReport.css";

const PatientReport = ({ patientId }) => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        const data = await ReportService.getPatientReport(patientId);
        setReport(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch report.");
      } finally {
        setLoading(false);
      }
    };
    if (patientId) fetchReport();
  }, [patientId]);

  const handleDownload = async () => {
    try {
      const blob = await ReportService.downloadPatientReport(patientId);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `PatientReport_${patientId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      console.error(err);
      alert("Failed to download report");
    }
  };

  if (loading) return <p className="loading">Loading patient report...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!report) return <p className="no-report">No report available.</p>;

  return (
    <div className="patient-report">
      <h2>Patient Report: {report.patient.name}</h2>

      <button onClick={handleDownload} className="download-btn">
        Download Report
      </button>

      <section className="report-section">
        <h3>Personal Info</h3>
        <p><strong>Email:</strong> {report.patient.email}</p>
        <p><strong>Age:</strong> {report.patient.age}</p>
        <p><strong>Gender:</strong> {report.patient.gender}</p>
      </section>

      <section className="report-section">
        <h3>Medical History</h3>
        {report.medicalHistory.length === 0 ? (
          <p>No medical history available.</p>
        ) : (
          <ul>
            {report.medicalHistory.map((item) => (
              <li key={item.id}>
                <strong>{new Date(item.date).toLocaleDateString()}:</strong> {item.diagnosis} by Dr. {item.doctorName}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="report-section">
        <h3>Appointments</h3>
        {report.appointments.length === 0 ? (
          <p>No appointments.</p>
        ) : (
          <ul>
            {report.appointments.map((appt) => (
              <li key={appt.id}>
                <strong>{new Date(appt.date).toLocaleDateString()} {appt.time}:</strong> Dr. {appt.doctorName} - Status: {appt.status}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="report-section">
        <h3>Payment History</h3>
        {report.payments.length === 0 ? (
          <p>No payments made.</p>
        ) : (
          <ul>
            {report.payments.map((pay) => (
              <li key={pay.id}>
                <strong>{new Date(pay.date).toLocaleDateString()}:</strong> ₹{pay.amount} via {pay.method} - Receipt #{pay.receiptNumber}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default PatientReport;