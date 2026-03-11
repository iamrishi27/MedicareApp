// import React from "react";
// import { Link } from "react-router-dom";
// import "../../styles/AppointmentCard.css";

// const AppointmentCard = ({ appointment }) => {
//   const {
//     _id,
//     doctor = {},
//     patient = {},
//     date,
//     time,
//     status = "pending",
//   } = appointment;

//   const doctorName = doctor.name || "N/A";
//   const patientName = patient.name || "N/A";

//   const lowerStatus = status.toLowerCase();
//   const isApproved = lowerStatus === "approved";

//   // Optional: format date nicely
//   const formattedDate = date ? new Date(date).toLocaleDateString() : "N/A";

//   return (
//     <div className="appointment-card">
//       <div className="appointment-info">
//         <p><strong>Patient:</strong> {patientName}</p>
//         <p><strong>Doctor:</strong> {doctorName}</p>
//         <p><strong>Date:</strong> {formattedDate}</p>
//         <p><strong>Time:</strong> {time || "N/A"}</p>
//         <p>
//           <strong>Status:</strong>{" "}
//           <span className={`status ${lowerStatus}`}>
//             {status.toUpperCase()}
//           </span>
//         </p>
//       </div>

//       {isApproved && (
//         <Link to={`/payment/${_id}`} className="pay-btn">
//           Pay Fees
//         </Link>
//       )}
//     </div>
//   );
// };

// export default AppointmentCard;