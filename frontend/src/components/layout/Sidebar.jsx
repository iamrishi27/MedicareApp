// import React, { useContext } from "react";
// import { Link, useLocation } from "react-router-dom";
// import AuthContext from "../../context/AuthContext";
// import "../../styles/Sidebar.css"; 

// const Sidebar = () => {
//   const { user } = useContext(AuthContext);
//   const location = useLocation();

//   if (!user) return null; // No sidebar if not logged in

//   return (
//     <aside className="sidebar">
//       <h3 className="sidebar-title">Menu</h3>
//       <nav>
//         {user.role === "patient" && (
//           <>
//             <Link
//               to="/dashboard"
//               className={`sidebar-link ${location.pathname === "/dashboard" ? "active" : ""}`}
//             >
//               Dashboard
//             </Link>
//             <Link
//               to="/appointments"
//               className={`sidebar-link ${location.pathname === "/appointments" ? "active" : ""}`}
//             >
//               Book Appointment
//             </Link>
//             <Link
//               to="/payments"
//               className={`sidebar-link ${location.pathname === "/payments" ? "active" : ""}`}
//             >
//               Payments
//             </Link>
//             <Link
//               to="/patient-history"
//               className={`sidebar-link ${location.pathname === "/patient-history" ? "active" : ""}`}
//             >
//               Medical History
//             </Link>
//             <Link
//               to="/profile"
//               className={`sidebar-link ${location.pathname === "/profile" ? "active" : ""}`}
//             >
//               Profile
//             </Link>
//           </>
//         )}

//         {user.role === "doctor" && (
//           <>
//             <Link
//               to="/doctor-dashboard"
//               className={`sidebar-link ${location.pathname === "/doctor-dashboard" ? "active" : ""}`}
//             >
//               Dashboard
//             </Link>
//             <Link
//               to="/appointments"
//               className={`sidebar-link ${location.pathname === "/appointments" ? "active" : ""}`}
//             >
//               Appointments
//             </Link>
//             <Link
//               to="/patients"
//               className={`sidebar-link ${location.pathname === "/patients" ? "active" : ""}`}
//             >
//               Patient List
//             </Link>
//             <Link
//               to="/doctor-history"
//               className={`sidebar-link ${location.pathname === "/doctor-history" ? "active" : ""}`}
//             >
//               My History
//             </Link>
//             <Link
//               to="/profile"
//               className={`sidebar-link ${location.pathname === "/profile" ? "active" : ""}`}
//             >
//               Profile
//             </Link>
//           </>
//         )}

//         {user.role === "admin" && (
//           <>
//             <Link
//               to="/admin-dashboard"
//               className={`sidebar-link ${location.pathname === "/admin-dashboard" ? "active" : ""}`}
//             >
//               Dashboard
//             </Link>
//             <Link
//               to="/manage-users"
//               className={`sidebar-link ${location.pathname === "/manage-users" ? "active" : ""}`}
//             >
//               Manage Users
//             </Link>
//             <Link
//               to="/manage-doctors"
//               className={`sidebar-link ${location.pathname === "/manage-doctors" ? "active" : ""}`}
//             >
//               Manage Doctors
//             </Link>
//             <Link
//               to="/manage-patients"
//               className={`sidebar-link ${location.pathname === "/manage-patients" ? "active" : ""}`}
//             >
//               Manage Patients
//             </Link>
//           </>
//         )}
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;