// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// import ProfileService from "./ProfileService";
// import "../../styles/DoctorProfile.css";

// const DoctorProfile = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user } = useSelector((state) => state.auth);

//   // ===== State =====
//   const [doctor, setDoctor] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ===== Fetch doctor profile =====
//   useEffect(() => {
//     const fetchDoctor = async () => {
//       try {
//         if (!id || id === "undefined" || id === "null") {
//           setError("Invalid doctor ID.");
//           setLoading(false);
//           return;
//         }

//         const data = await ProfileService.getDoctorProfile(id);

//         // Normalize experience and fees
//         data.experience = data.experience ?? 0;
//         data.fees = data.fees ?? 0;

//         setDoctor(data);
//       } catch (err) {
//         console.error("Fetch doctor error:", err);
//         setError(err?.message || "Failed to load doctor profile.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDoctor();
//   }, [id]);

//   // ===== Loading / Error states =====
//   if (loading) return <div className="doctor-loading">Loading doctor profile...</div>;
//   if (error) return <div className="doctor-error">{error}</div>;
//   if (!doctor) return <div className="doctor-error">Doctor not found.</div>;

//   // ===== Roles =====
//   const isOwnProfile = user?.role === "doctor" && user._id === doctor._id;
//   const isPatient = user?.role === "patient";

//   return (
//     <div className="doctor-profile-container">
//       <div className="doctor-profile-card">
//         <div className="doctor-profile-header">
//           {/* ✅ Display profile photo */}
//           <img
//             src={doctor.profilePhoto}
//             alt={doctor.name}
//             className="doctor-profile-photo"
//           />

//           <div className="doctor-profile-info">
//             <h2 className="doctor-name">Dr. {doctor.name}</h2>
//             <p className="doctor-specialization">
//               {doctor.specialization || "General Practitioner"}
//             </p>

//             <div className="doctor-stats">
//               <div className="stat-box">
//                 <span className="stat-label">Experience</span>
//                 <span className="stat-value">{doctor.experience}+ Years</span>
//               </div>
//               <div className="stat-box">
//                 <span className="stat-label">Consultation Fees</span>
//                 <span className="stat-value">₹{doctor.fees}</span>
//               </div>
//             </div>

//             <div className="doctor-details">
//               <p><strong>Email:</strong> {doctor.email || "Not provided"}</p>
//               <p><strong>Phone:</strong> {doctor.phone || "Not provided"}</p>
//               <p><strong>Bio:</strong> {doctor.bio || "Not provided"}</p>
//               <p><strong>Personal Info:</strong> {doctor.personalInfo || "Not provided"}</p>
//               <p><strong>Professional Info:</strong> {doctor.professionInfo || "Not provided"}</p>
//             </div>

//             <div className="doctor-actions">
//               {isOwnProfile && (
//                 <button
//                   className="doctor-edit-btn"
//                   onClick={() => navigate("/edit-profile")}
//                 >
//                   Edit Profile
//                 </button>
//               )}

//               {isPatient && (
//                 // <Link
//                 //   to={`/book-appointment/${doctor._id}`}
//                 //   className="doctor-book-btn"
//                 // >
//                 //   Book Appointment
//                 // </Link>



//                 <Link
//   to={`/book-appointment/${doctor._id}?fee=${doctor.fees}`}
//   className="doctor-book-btn"
// >
//   Book Appointment
// </Link>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoctorProfile;


// src/features/profile/DoctorProfile.jsx

import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProfileService from "./ProfileService";
import "../../styles/DoctorProfile.css";

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================= FETCH DOCTOR =================
  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        if (!id) {
          setError("Invalid doctor ID");
          setLoading(false);
          return;
        }

        const data = await ProfileService.getDoctorProfile(id);

        // Set safe defaults
        const formattedDoctor = {
          ...data,
          bio: data.bio || "Not provided",
          personalInfo: data.personalInfo || "Not provided",
          // professionInfo: data.professionInfo || "Not provided",
          // qualification: data.qualification || "N/A",
          hospital: data.hospital || "N/A",
          availability: data.availability || "N/A",
          specialization: data.specialization || "General Practitioner",
          experience: data.experience ?? 0,
          fees: data.consultationFee ?? 0,
          profilePhoto:
            data.profilePhoto ||
            data.profilePhotoUrl ||
            "/assets/images/default-doctor.png",
        };

        setDoctor(formattedDoctor);
      } catch (err) {
        console.error("Fetch doctor error:", err);
        setError(err?.message || "Failed to load doctor profile");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  // ================= LOADING STATES =================
  if (loading)
    return <div className="doctor-loading">Loading doctor profile...</div>;

  if (error)
    return <div className="doctor-error">{error}</div>;

  if (!doctor)
    return <div className="doctor-error">Doctor not found.</div>;

  const isOwnProfile =
    user?.role === "doctor" && user._id === doctor._id;

  const isPatient = user?.role === "patient";

  return (
    <div className="doctor-profile-container">
      <div className="doctor-profile-card">

        {/* ✅ FIXED IMAGE LOGIC */}
        <img
          src={doctor.profilePhoto}
          alt={doctor.name}
          className="doctor-profile-photo"
          onError={(e) => {
            e.target.src = "/assets/images/default-doctor.png";
          }}
        />

        <h2>Dr. {doctor.name}</h2>

        <p><strong>Specialization:</strong> {doctor.specialization}</p>
        <p><strong>Experience:</strong> {doctor.experience}+ Years</p>
        <p><strong>Consultation Fees:</strong> ₹{doctor.fees}</p>
        <p><strong>Email:</strong> {doctor.email || "Not provided"}</p>
        <p><strong>Phone:</strong> {doctor.phone || "Not provided"}</p>
        <p><strong>Bio:</strong> {doctor.bio}</p>
        {/* <p><strong>Personal Info:</strong> {doctor.personalInfo}</p>
        <p><strong>Professional Info:</strong> {doctor.professionInfo}</p> */}
        <p><strong>Qualification:</strong> {doctor.qualification}</p>
        <p><strong>Hospital:</strong> {doctor.hospital}</p>
        <p><strong>Availability:</strong> {doctor.availability}</p>

        {/* ================= ACTION BUTTONS ================= */}

        {isOwnProfile && (
          <button
            className="doctor-edit-btn"
            onClick={() => navigate("/edit-profile")}
          >
            Edit Profile
          </button>
        )}

        {isPatient && (
          <Link
            to={`/book-appointment/${doctor._id}?fee=${doctor.fees}`}
            className="doctor-book-btn"
          >
            Book Appointment
          </Link>
        )}

      </div>
    </div>
  );
};

export default DoctorProfile;