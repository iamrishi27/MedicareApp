// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "../../styles/DoctorCard.css";

// const DoctorCard = ({ doctor }) => {
//   const navigate = useNavigate();

//   const handleViewProfile = () => {
//     navigate(`/doctor/${doctor._id}`); 
//   };

//   // Ensure profile photo URL is absolute
//   const profilePhotoUrl =
//     doctor.profilePhoto && !doctor.profilePhoto.startsWith("http")
//       ? `http://localhost:5000/${doctor.profilePhoto}`
//       : doctor.profilePhoto || "/assets/images/default-doctor.png";

//   return (
//     <div className="doctor-card">
//       {/* Doctor photo */}
//       <img
//         src={profilePhotoUrl}
//         alt={doctor.name}
//         className="doctor-photo"
//       />

//       {/* Doctor info */}
//       <div className="doctor-details">
//         <h3 className="doctor-name">Dr. {doctor.name}</h3>
//         <p className="doctor-specialization">{doctor.specialization || "N/A"}</p>
//         <p className="doctor-fees">Fees: ₹{doctor.fees || "N/A"}</p>
//       </div>

//       {/* View profile button */}
//       <button className="view-profile-btn" onClick={handleViewProfile}>
//         View Profile
//       </button>
//     </div>
//   );
// };

// export default DoctorCard;

// src/features/doctors/DoctorCard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileService from "../../features/profile/ProfileService";
import "../../styles/DoctorCard.css";

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();
  const [latestFee, setLatestFee] = useState(doctor.consultationFee ?? 0);

  // Fetch latest fee from backend when component mounts
  useEffect(() => {
    const fetchFee = async () => {
      try {
        const data = await ProfileService.getDoctorProfile(doctor._id);
        setLatestFee(data.consultationFee ?? 0);
      } catch (err) {
        console.error("Error fetching doctor fee:", err);
      }
    };
    fetchFee();
  }, [doctor._id]);

  const handleViewProfile = () => {
    navigate(`/doctor/${doctor._id}`);
  };



  // Ensure profile photo URL is absolute
  const profilePhotoUrl =
    doctor.profilePhoto && !doctor.profilePhoto.startsWith("http")
      ? `http://localhost:5000/${doctor.profilePhoto}`
      : doctor.profilePhoto || "/assets/images/default-doctor.png";

  return (
    <div className="doctor-card">
      <img src={profilePhotoUrl} alt={doctor.name} className="doctor-photo" />

      <div className="doctor-details">
        <h3 className="doctor-name">Dr. {doctor.name}</h3>
        <p className="doctor-specialization">{doctor.specialization || "N/A"}</p>
        <p className="doctor-fees">Fees: ₹{latestFee}</p>
      </div>

      <div className="doctor-card-buttons">
        <button className="view-profile-btn" onClick={handleViewProfile}>
          View Profile
        </button>
       
      </div>
    </div>
  );
};

export default DoctorCard;