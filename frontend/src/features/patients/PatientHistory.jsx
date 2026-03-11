import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import PatientService from "./PatientService";
import "../../styles/PatientHistory.css";

const PatientHistory = () => {
  const { patientId: paramId } = useParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useSelector((state) => state.auth);

  const [history, setHistory] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newHistory, setNewHistory] = useState({
    date: "",
    diagnosis: "",
    treatment: "",
    notes: "",
  });
  const [adding, setAdding] = useState(false);
  const [latestId, setLatestId] = useState(null);

  const patientId =
    user?.role?.toLowerCase() === "patient" ? user._id : paramId;

  useEffect(() => {
    if (!authLoading && !patientId) {
      navigate("/patients", { replace: true });
    }
  }, [authLoading, patientId, navigate]);

  const fetchData = async () => {
    if (!patientId) return;

    setLoading(true);
    setError("");

    try {
      const patient = await PatientService.getPatientById(patientId);
      setPatientName(patient?.name || "Patient");

      const data = await PatientService.getPatientHistory(patientId);
      setHistory(
        Array.isArray(data)
          ? data.sort((a, b) => new Date(b.date) - new Date(a.date))
          : []
      );
    } catch (err) {
      console.error("[PatientHistory] fetchData error:", err.message);
      setError(err.message || "Failed to fetch medical history.");
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && patientId) fetchData();
  }, [authLoading, patientId]);

  const handleAddHistory = async (e) => {
    e.preventDefault();
    setError("");

    if (!newHistory.diagnosis || !newHistory.notes) {
      setError("Diagnosis and notes are required.");
      return;
    }

    try {
      setAdding(true);
      const response = await PatientService.addPatientHistory(
        patientId,
        newHistory
      );

      if (response?.history?._id) setLatestId(response.history._id);

      setNewHistory({ date: "", diagnosis: "", treatment: "", notes: "" });

      fetchData();
    } catch (err) {
      console.error(
        "[PatientHistory] handleAddHistory error:",
        err.message
      );
      setError(err.message || "Failed to add medical history.");
    } finally {
      setAdding(false);
    }
  };

  if (authLoading || loading)
    return (
      <div className="patient-loading">
        Loading medical history...
      </div>
    );

  if (error)
    return (
      <div className="patient-error">
        {error}
      </div>
    );

  return (
    <div className="patient-history-container">
      <h2 className="patient-name-title">
        {patientName}'s Medical History
      </h2>

      {history.length === 0 && (
        <p className="no-history">No medical history found.</p>
      )}

      {history.length > 0 && (
        <div className="history-list">
          {history.map((record) => (
            <div
              key={record._id}
              className={`history-card ${
                record._id === latestId ? "highlight" : ""
              }`}
            >
              <p><strong>Date:</strong>{" "}
                {record.date
                  ? new Date(record.date).toLocaleDateString()
                  : "N/A"}
              </p>
              <p><strong>Doctor:</strong> {record.doctorName || "Unknown"}</p>
              <p><strong>Diagnosis:</strong> {record.diagnosis || "Not provided"}</p>
              <p><strong>Treatment:</strong> {record.treatment || "Not provided"}</p>
              <p><strong>Notes:</strong> {record.notes || "Not provided"}</p>
            </div>
          ))}
        </div>
      )}

      {(user?.role?.toLowerCase() === "doctor" ||
        user?.role?.toLowerCase() === "admin") &&
        patientId && (
          <div className="add-history-form">
            <h3>Add Medical History</h3>
            <form onSubmit={handleAddHistory}>
              <label>
                Date:
                <input
                  type="date"
                  value={newHistory.date}
                  onChange={(e) =>
                    setNewHistory({ ...newHistory, date: e.target.value })
                  }
                />
              </label>

              <label>
                Diagnosis:
                <input
                  type="text"
                  value={newHistory.diagnosis}
                  onChange={(e) =>
                    setNewHistory({
                      ...newHistory,
                      diagnosis: e.target.value,
                    })
                  }
                  required
                />
              </label>

              <label>
                Treatment:
                <input
                  type="text"
                  value={newHistory.treatment}
                  onChange={(e) =>
                    setNewHistory({
                      ...newHistory,
                      treatment: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Notes:
                <textarea
                  value={newHistory.notes}
                  onChange={(e) =>
                    setNewHistory({ ...newHistory, notes: e.target.value })
                  }
                  required
                />
              </label>

              <button type="submit" disabled={adding}>
                {adding ? "Adding..." : "Add History"}
              </button>
            </form>
          </div>
        )}

      <button onClick={() => navigate(-1)} className="btn-back">
        Back
      </button>
    </div>
  );
};

export default PatientHistory;