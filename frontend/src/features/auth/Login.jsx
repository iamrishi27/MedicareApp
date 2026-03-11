import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "./authSlice";

// React icons
import { MdEmail, MdLock, MdInfoOutline, MdLocalHospital } from "react-icons/md";
import { SiReact } from "react-icons/si";
import { CiStethoscope } from "react-icons/ci";

import "./Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state
  const { user, loading, error } = useSelector((state) => state.auth);

  // Local form state
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  // Redirect if logged in
  useEffect(() => {
    if (user) navigate("/"); // go to home/dashboard
  }, [user, navigate]);

  return (
    <div className="login-page">
      {/* LEFT PANEL */}
      <div className="login-left">
        <h2 className="login-title">Login</h2>

        <div className="login-info-box">
          <MdInfoOutline className="info-icon" />
          <span>Enter your credentials to access your account.</span>
        </div>

        {/* Show backend error */}
        {error && <div className="login-error">{error.message || error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <MdEmail className="input-icon" />
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <MdLock className="input-icon" />
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="form-input"
            />
          </div>

          <button
            type="submit"
            className={`login-button ${loading ? "disabled" : ""}`}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="login-footer">
          Don't have an account?{" "}
          <Link to="/register" className="login-link">
            Register
          </Link>
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">
        <div className="medical-panel">
          <h3 className="medical-title">
            <MdLocalHospital className="medical-icon" /> Welcome to Medicare{" "}
            <SiReact className="react-icon" />
          </h3>
          <p className="medical-text">
            Your health, our priority. Manage appointments, payments, and medical history in one place.
          </p>

          <div className="medical-features">
            <div className="feature-item">
              <CiStethoscope className="feature-icon" />
              <span>Book Appointments Easily</span>
            </div>
            <div className="feature-item">
              <MdLock className="feature-icon" />
              <span>Secure Payments</span>
            </div>
            <div className="feature-item">
              <MdEmail className="feature-icon" />
              <span>Instant Notifications</span>
            </div>
            <div className="feature-item">
              <MdInfoOutline className="feature-icon" />
              <span>Access Medical History</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;