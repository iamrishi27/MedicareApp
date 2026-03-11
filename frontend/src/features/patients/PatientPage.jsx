// // src/features/patients/PatientPage.jsx
// import React, { useEffect, useState } from "react";
// import PatientCard from "../../components/common/PatientCard";
// import Loader from "../../components/ui/Loader";
// import "../../styles/PatientPage.css"; // Create or reuse CSS

// const PatientPage = () => {
//   const [patients, setPatients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchPatients = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch("/api/patients"); // Your API endpoint
//         if (!response.ok) throw new Error("Failed to fetch patients");
//         const data = await response.json();
//         setPatients(data);
//       } catch (err) {
//         setError(err.message || "Something went wrong");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPatients();
//   }, []);

//   if (loading) return <Loader />;
//   if (error) return <p className="error-text">{error}</p>;

//   return (
//     <div className="patient-page-container">
//       <h2>All Patients</h2>
//       <div className="patient-grid">
//         {patients.length ? (
//           patients.map((patient) => (
//             <PatientCard key={patient._id || patient.id} patient={patient} />
//           ))
//         ) : (
//           <p>No patients found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PatientPage;