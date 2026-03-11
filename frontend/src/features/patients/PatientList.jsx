import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import PatientService from "./PatientService";
import "../../styles/PatientList.css";

const PatientList = () => {
  const { user } = useSelector((state) => state.auth);

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 Fetch Patients
  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      // 🔐 Role Protection
      if (!user || !["doctor", "admin"].includes(user?.role?.toLowerCase())) {
        setError("Access Denied");
        setPatients([]);
        return;
      }

      const data = await PatientService.getAllPatients();

      if (Array.isArray(data)) {
        setPatients(data);
      } else {
        setPatients([]);
      }

    } catch (err) {
      console.error("Patient fetch error:", err);

      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Failed to fetch patients."
      );

      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Refetch when user changes
  useEffect(() => {
    if (user) {
      fetchPatients();
    }
  }, [user]);

  // 🔹 Loading State
  if (loading) {
    return (
      <div className="patient-list-loading">
        Loading patients...
      </div>
    );
  }

  // 🔹 Error State
  if (error) {
    return (
      <div className="patient-list-error">
        {error}
      </div>
    );
  }

  return (
    <div className="patient-list-container">
      <h2 className="patient-list-title">All Patients</h2>

      {patients.length === 0 ? (
        <p className="no-patients">No patients found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((patient) => (
                <tr key={patient._id}>
                  <td>{patient?.name || "N/A"}</td>
                  <td>{patient?.email || "N/A"}</td>
                  <td>{patient?.phone || "N/A"}</td>

                  <td className="actions">
                    <Link
                      to={`/patient/profile/${patient._id}`}
                      className="btn-view"
                    >
                      View Profile
                    </Link>

                    <Link
                      to={`/patient/history/${patient._id}`}
                      className="btn-history"
                    >
                      View History
                    </Link>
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

export default PatientList;