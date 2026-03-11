import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "./authSlice";

// React icons
import { MdEmail, MdLock, MdPerson, MdInfoOutline, MdLocalHospital } from "react-icons/md";
import { SiReact } from "react-icons/si";
import { CiStethoscope } from "react-icons/ci";

import "./Register.css";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // ✅ hook to redirect

  // Redux state
  const { loading, error } = useSelector((state) => state.auth);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
  });

  const { name, email, password, role } = formData;

  // Handle input changes
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await dispatch(registerUser(formData)).unwrap();

      if (response) {
        // ✅ Redirect to login page after successful registration
        navigate("/login", { replace: true });
      }
    } catch (err) {
      console.error(err);
      // Stay on page if error
    }
  };

  return (
    <div className="register-page">
      <div className="register-left">
        <h2 className="register-title">Register</h2>

        <div className="register-info-box">
          <MdInfoOutline className="info-icon" />
          <span>Fill out the form to create a new account.</span>
        </div>

        {error && <div className="register-error">{error.message || error}</div>}

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <MdPerson className="input-icon" />
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="form-input"
            />
          </div>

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

          <div className="form-group">
            <select
              name="role"
              value={role}
              onChange={handleChange}
              className="form-input"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          <button
            type="submit"
            className={`register-button ${loading ? "disabled" : ""}`}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="register-footer">
          Already have an account?{" "}
          <Link to="/login" className="register-link">
            Login
          </Link>
        </p>
      </div>

      <div className="register-right">
        <div className="medical-panel">
          <h3 className="medical-title">
            <MdLocalHospital className="medical-icon" /> Welcome to Medicare{" "}
            <SiReact className="react-icon" />
          </h3>
          <p className="medical-text">
            Your health, our priority. Manage appointments, payments, and medical history in one place.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;