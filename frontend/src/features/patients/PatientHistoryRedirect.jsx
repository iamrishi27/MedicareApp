// // src/features/patients/PatientHistoryRedirect.jsx
// import React from "react";
// import { useParams, Navigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import PatientHistory from "./PatientHistory";

// const PatientHistoryRedirect = () => {
//   const { patientId: paramId } = useParams();
//   const { user, loading } = useSelector((state) => state.auth);

//   // 1️⃣ Wait until auth is loaded
//   if (loading) {
//     return (
//       <p style={{ textAlign: "center", marginTop: "20vh" }}>
//         Loading...
//       </p>
//     );
//   }

//   // 2️⃣ Patient always sees their own history
//   if (user?.role?.toLowerCase() === "patient") {
//     return <PatientHistory />;
//   }

//   // 3️⃣ Doctor/Admin must have patientId
//   if (!paramId) {
//     return <Navigate to="/patients" replace />;
//   }

//   return <PatientHistory />;
// };

// export default PatientHistoryRedirect;