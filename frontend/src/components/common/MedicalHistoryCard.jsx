import React from "react";
import "../../styles/MedicalHistoryCard.css";

const MedicalHistoryCard = ({ entry }) => {
  return (
    <div className="medical-history-card">
      <p><span className="label">Date:</span> {new Date(entry.date).toLocaleDateString()}</p>
      <p><span className="label">Diagnosis:</span> {entry.diagnosis}</p>
      <p><span className="label">Treatment:</span> {entry.treatment}</p>
      <p><span className="label">Prescribed By:</span> {entry.doctorName}</p>
    </div>
  );
};

export default MedicalHistoryCard;