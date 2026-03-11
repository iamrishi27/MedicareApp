// // src/features/profile/PatientProfile.jsx
// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import axios from "../../app/axiosConfig";
// import MedicalHistoryCard from "../../components/common/MedicalHistoryCard";
// import "../../styles/PatientProfile.css";

// const PatientProfile = () => {
//   const { user } = useSelector((state) => state.auth);
//   const { patientId } = useParams(); 
//   const navigate = useNavigate();

//   const [patient, setPatient] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchPatient = async () => {
//       if (!user) {
//         setError("You must be logged in to view this page");
//         setLoading(false);
//         return;
//       }

//       const idToFetch = patientId || user._id;
//       if (!idToFetch) {
//         setError("No patient ID provided.");
//         setLoading(false);
//         return;
//       }

//       try {
//         const response = await axios.get(`/patients/${idToFetch}`);
//         const data = response.data;

//         // Make profilePhoto URL absolute
//         if (data.profilePhoto && !data.profilePhoto.startsWith("http")) {
//           data.profilePhoto = `http://localhost:5000/${data.profilePhoto}`;
//         }

//         setPatient(data);
//       } catch (err) {
//         console.error("Error fetching patient:", err);
//         if (err.response?.status === 403) setError("No permission to view this patient.");
//         else if (err.response?.status === 404) setError("Patient not found.");
//         else setError("Failed to load patient profile.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPatient();
//   }, [user, patientId]);

//   if (loading) return <div>Loading patient profile...</div>;
//   if (error) return <div className="error">{error}</div>;
//   if (!patient) return <div>No patient data found.</div>;

//   const isOwnProfile = !patientId || patientId === user?._id;
//   const handleEditClick = () => navigate("/edit-profile");

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <img
//           src={patient.profilePhoto || "/assets/images/default-patient.png"}
//           alt={patient.name}
//           className="profile-photo"
//         />
//         <div className="profile-info">
//           <h2>{patient.name}</h2>
//           <p><strong>Email:</strong> {patient.email}</p>
//           <p><strong>Phone:</strong> {patient.phone || "Not provided"}</p>
//           <p><strong>Bio:</strong> {patient.bio || "No bio available"}</p>
//           <p><strong>Personal Info:</strong> {patient.personalInfo || "Not provided"}</p>
//           <p><strong>Professional Info:</strong> {patient.professionInfo || "Not provided"}</p>

//           {isOwnProfile && (
//             <button className="edit-profile-button" onClick={handleEditClick}>
//               Edit Profile
//             </button>
//           )}
//         </div>
//       </div>

//       <h3>Medical History</h3>
//       {patient.medicalHistory?.length > 0 ? (
//         <div className="medical-history-list">
//           {patient.medicalHistory.map((entry, idx) => (
//             <MedicalHistoryCard key={idx} entry={entry} />
//           ))}
//         </div>
//       ) : (
//         <p>No medical history available</p>
//       )}
//     </div>
//   );
// };

// export default PatientProfile;



// src/features/profile/PatientProfile.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "../../app/axiosConfig";
import MedicalHistoryCard from "../../components/common/MedicalHistoryCard";
import "../../styles/PatientProfile.css";

const PatientProfile = () => {
  const { user } = useSelector((state) => state.auth);
  const { patientId } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      if (!user) {
        setError("You must be logged in to view this page");
        setLoading(false);
        return;
      }

      const idToFetch = patientId || user._id;
      if (!idToFetch) {
        setError("No patient ID provided.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`/patients/${idToFetch}`);
        const data = response.data;

        // Convert profile photo to absolute URL
        if (data.profilePhoto && !data.profilePhoto.startsWith("http")) {
          data.profilePhoto = `http://localhost:5000/${data.profilePhoto}`;
        }

        setPatient(data);
      } catch (err) {
        console.error("Error fetching patient:", err);
        if (err.response?.status === 403) setError("No permission to view this patient.");
        else if (err.response?.status === 404) setError("Patient not found.");
        else setError("Failed to load patient profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [user, patientId]);

  if (loading) return <div>Loading patient profile...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!patient) return <div>No patient data found.</div>;

  const isOwnProfile = !patientId || patientId === user?._id;
  const handleEditClick = () => navigate("/edit-profile");

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img
          src={patient.profilePhoto || "/assets/images/default-patient.png"}
          alt={patient.name}
          className="profile-photo"
        />
        <div className="profile-info">
          <h2>{patient.name}</h2>
          <p><strong>Email:</strong> {patient.email}</p>
          <p><strong>Phone:</strong> {patient.phone || "Not provided"}</p>
          <p><strong>Bio:</strong> {patient.bio || "No bio available"}</p>

          {/* Professional display */}
          <p><strong>Age:</strong> {patient.age || "N/A"}</p>
          <p>
            <strong>Birth Date:</strong>{" "}
            {patient.birthDate
              ? new Date(patient.birthDate).toLocaleDateString("en-GB")
              : "N/A"}
          </p>
          <p><strong>Gender:</strong> {patient.gender || "N/A"}</p>
          <p><strong>Blood Group:</strong> {patient.bloodGroup || "N/A"}</p>
          <p><strong>Allergies:</strong> {patient.allergies || "None"}</p>
          <p>
            <strong>Last Visit:</strong>{" "}
            {patient.lastVisit
              ? new Date(patient.lastVisit).toLocaleDateString("en-GB")
              : "N/A"}
          </p>

          {isOwnProfile && (
            <button className="edit-profile-button" onClick={handleEditClick}>
              Edit Profile
            </button>
          )}
        </div>
      </div>

      <h3>Medical History</h3>
      {patient.medicalHistory?.length > 0 ? (
        <div className="medical-history-list">
          {patient.medicalHistory.map((entry, idx) => (
            <MedicalHistoryCard key={idx} entry={entry} />
          ))}
        </div>
      ) : (
        <p>No medical history available</p>
      )}
    </div>
  );
};

export default PatientProfile;