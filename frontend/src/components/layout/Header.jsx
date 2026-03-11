import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../features/auth/authSlice";
import "../../styles/Header.css";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  // Logout function
  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  // Helper to check user role
  const hasRole = (roleName) =>
    user?.role?.toLowerCase() === roleName.toLowerCase();

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <Link to="/">Medicare</Link>
      </div>

      {/* Navigation */}
      <nav className="nav">
        {user ? (
          <>
            {/* Home link dynamic: all roles go to Home.jsx */}
            <Link className="nav-link" to="/">Home</Link>

            {/* Dashboard link visible to all logged-in users */}
            <Link className="nav-link" to="/dashboard">Dashboard</Link>

            {/* ================== Patient Links ================== */}
            {hasRole("patient") && (
              <>
                <Link className="nav-link" to="/patient/profile">My Profile</Link>
                <Link className="nav-link" to="/appointments">Appointments</Link>
                <Link className="nav-link" to="/patient/history">Medical History</Link>
              </>
            )}

            {/* ================== Doctor Links ================== */}
            {hasRole("doctor") && (
              <>
                <Link className="nav-link" to="/appointments">Appointments</Link>
                <Link className="nav-link" to="/patients">All Patients</Link>
                <Link className="nav-link" to={`/doctor/${user._id}`}>My Profile</Link>
              </>
            )}

            {/* ================== Admin Links ================== */}
            {hasRole("admin") && (
              <>
                <Link className="nav-link" to="/manage-users">Manage Users</Link>
                <Link className="nav-link" to="/manage-doctors">Manage Doctors</Link>
                <Link className="nav-link" to="/manage-patients">Manage Patients</Link>
              </>
            )}

            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;