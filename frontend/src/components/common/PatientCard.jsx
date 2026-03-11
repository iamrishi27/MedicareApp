import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/PatientCard.css";

const PatientCard = ({ patient }) => {
  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate(`/patient/profile/${patient._id}`); 
  };


  const profilePhotoUrl =
    patient.profilePhoto && !patient.profilePhoto.startsWith("http")
      ? `http://localhost:5000/${patient.profilePhoto}`
      : patient.profilePhoto || "/assets/images/default-patient.png";

  return (
    <div className="patient-card">
      <img
        src={profilePhotoUrl}
        alt={patient.name}
        className="patient-photo"
      />
      <div className="patient-info">
        <h3 className="patient-name">{patient.name}</h3>
        <p className="patient-email">{patient.email}</p>
      </div>
      <button className="view-profile-btn" onClick={handleViewProfile}>
        View Profile
      </button>
    </div>
  );
};

export default PatientCard;