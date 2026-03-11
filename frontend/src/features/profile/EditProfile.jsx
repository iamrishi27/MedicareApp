// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { setUser } from "../auth/authSlice";
// import ProfileService from "./ProfileService";
// import "../../styles/EditProfile.css";

// const EditProfile = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const user = useSelector((state) => state.auth.user);

//   // ===== Form state =====
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     bio: "",
//     personalInfo: "",
//     professionInfo: "",
//     experience: 0,
//     fees: 0,
//     profilePhoto: null,
//   });

//   const [preview, setPreview] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // ===== Initialize form =====
//   useEffect(() => {
//     if (!user) return;

//     setFormData({
//       name: user.name || "",
//       email: user.email || "",
//       phone: user.phone || "",
//       bio: user.bio || "",
//       personalInfo: user.personalInfo || "",
//       professionInfo: user.professionInfo || "",
//       experience: user.experience ?? 0,
//       fees: user.fees ?? 0,
//       profilePhoto: null,
//     });

//     setPreview(user.profilePhotoUrl || user.profilePhoto
//       ? user.profilePhoto.startsWith("http")
//         ? user.profilePhoto
//         : `http://localhost:5000/${user.profilePhoto}?t=${new Date().getTime()}`
//       : "/assets/images/default-doctor.png");
//   }, [user]);

//   // ===== Handle change =====
//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (name === "profilePhoto" && files?.length > 0) {
//       const file = files[0];
//       setFormData((prev) => ({ ...prev, profilePhoto: file }));
//       setPreview(URL.createObjectURL(file));
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]:
//           name === "experience" || name === "fees"
//             ? value === "" ? 0 : Number(value)
//             : value,
//       }));
//     }
//   };

//   // ===== Save profile =====
//   const handleSave = async () => {
//     if (!user) return;

//     setLoading(true);
//     setError("");

//     try {
//       const data = new FormData();
//       data.append("name", formData.name);
//       data.append("email", formData.email);
//       data.append("phone", formData.phone);
//       data.append("bio", formData.bio);
//       data.append("personalInfo", formData.personalInfo);
//       data.append("professionInfo", formData.professionInfo);
//       data.append("experience", formData.experience ?? 0);
//       data.append("fees", formData.fees ?? 0);

//       if (formData.profilePhoto instanceof File) {
//         data.append("profilePhoto", formData.profilePhoto);
//       }

//       const updatedUser = await ProfileService.updateProfile(
//         data,
//         user._id,
//         user.role
//       );

//       dispatch(setUser(updatedUser));
//       navigate(-1);
//     } catch (err) {
//       console.error("Update Error:", err);
//       setError(err?.response?.data?.message || "Failed to save profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!user) return <div className="edit-profile-container">Loading profile...</div>;

//   return (
//     <div className="edit-profile-container">
//       <div className="edit-profile-card">
//         <h2>Edit Profile</h2>
//         {error && <p className="edit-error">{error}</p>}

//         <div className="edit-form">
//           <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
//           <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
//           <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
//           <textarea name="bio" value={formData.bio} onChange={handleChange} placeholder="Bio" />
//           <textarea name="personalInfo" value={formData.personalInfo} onChange={handleChange} placeholder="Personal Info" />
//           <textarea name="professionInfo" value={formData.professionInfo} onChange={handleChange} placeholder="Professional Info" />

//           {user.role === "doctor" && (
//             <>
//               <input
//                 name="experience"
//                 type="number"
//                 value={formData.experience}
//                 onChange={handleChange}
//                 placeholder="Experience (Years)"
//               />
//               <input
//                 name="fees"
//                 type="number"
//                 value={formData.fees}
//                 onChange={handleChange}
//                 placeholder="Consultation Fees"
//               />
//             </>
//           )}

//           <input type="file" name="profilePhoto" onChange={handleChange} accept="image/*" />
//           {preview && <img src={preview} alt="Preview" className="profile-preview" />}

//           <button onClick={handleSave} disabled={loading}>
//             {loading ? "Saving..." : "Save Changes"}
//           </button>
//           <button onClick={() => navigate(-1)}>Cancel</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EditProfile;



// src/features/profile/EditProfile.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../auth/authSlice";
import ProfileService from "./ProfileService";
import "../../styles/EditProfile.css";

const EditProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    experience: 0,
    fees: 0,
    qualification: "",
    hospital: "",
    availability: "",
    age: "",
    gender: "",
    bloodGroup: "",
    allergies: "",
    birthDate: "",
    lastVisit: "",
    profilePhoto: null,
  });

  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ========================= LOAD USER DATA =========================
  useEffect(() => {
    if (!user) return;

    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      bio: user.bio || "",
      experience: user.experience ?? 0,
      fees: user.consultationFee ?? 0,
      qualification: user.qualification || "",
      hospital: user.hospital || "",
      availability: user.availability || "",
      age: user.age ?? "",
      gender: user.gender || "",
      bloodGroup: user.bloodGroup || "",
      allergies: user.allergies || "",
      birthDate: user.birthDate
        ? new Date(user.birthDate).toISOString().split("T")[0]
        : "",
      lastVisit: user.lastVisit
        ? new Date(user.lastVisit).toISOString().split("T")[0]
        : "",
      profilePhoto: null,
    });

    // ✅ Proper preview handling
    if (user.profilePhoto) {
      const imageUrl = user.profilePhoto.startsWith("http")
        ? user.profilePhoto
        : `http://localhost:5000/${user.profilePhoto}?t=${Date.now()}`;
      setPreview(imageUrl);
    } else {
      setPreview(
        user.role === "doctor"
          ? "/assets/images/default-doctor.png"
          : "/assets/images/default-patient.png"
      );
    }
  }, [user]);

  // ========================= HANDLE INPUT CHANGE =========================
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    // Image upload
    if (name === "profilePhoto" && files?.length > 0) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, profilePhoto: file }));
      setPreview(URL.createObjectURL(file));
      return;
    }

    // Convert numbers properly
    if (["experience", "fees", "age"].includes(name)) {
      setFormData((prev) => ({
        ...prev,
        [name]: value === "" ? "" : Number(value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // ========================= SAVE PROFILE =========================
  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    setError("");

    try {
      const data = new FormData();

      // Common fields
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("bio", formData.bio);

      // Doctor fields
      if (user.role === "doctor") {
        data.append("experience", formData.experience || 0);
        data.append("consultationFee", formData.fees || 0);
        data.append("qualification", formData.qualification);
        data.append("hospital", formData.hospital);
        data.append("availability", formData.availability);
      }

      // Patient fields
      if (user.role === "patient") {
        data.append("age", formData.age || 0);
        data.append("gender", formData.gender);
        data.append("bloodGroup", formData.bloodGroup);
        data.append("allergies", formData.allergies);
        data.append("birthDate", formData.birthDate || "");
        data.append("lastVisit", formData.lastVisit || "");
      }

      // Profile photo
      if (formData.profilePhoto instanceof File) {
        data.append("profilePhoto", formData.profilePhoto);
      }

      // API Call
      const updatedUser = await ProfileService.updateProfile(
        data,
        user._id,
        user.role
      );

      // Update Redux
      dispatch(setUser(updatedUser));

      navigate(-1);

    } catch (err) {
      console.error("Update Error:", err);
      setError(err?.response?.data?.message || "Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="edit-profile-container">Loading profile...</div>;

  return (
    <div className="edit-profile-container">
      <div className="edit-profile-card">
        <h2>Edit Profile</h2>
        {error && <p className="edit-error">{error}</p>}

        <div className="edit-form">

          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
          <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
          <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
          <textarea name="bio" value={formData.bio} onChange={handleChange} placeholder="Bio" />

          {/* ================= DOCTOR FIELDS ================= */}
          {user.role === "doctor" && (
            <>
              <input type="number" name="experience" value={formData.experience} onChange={handleChange} placeholder="Experience (Years)" />
              <input type="number" name="fees" value={formData.fees} onChange={handleChange} placeholder="Consultation Fees" />
              <input type="text" name="qualification" value={formData.qualification} onChange={handleChange} placeholder="Qualification" />
              <input type="text" name="hospital" value={formData.hospital} onChange={handleChange} placeholder="Hospital" />
              <input type="text" name="availability" value={formData.availability} onChange={handleChange} placeholder="Availability" />
            </>
          )}

          {/* ================= PATIENT FIELDS ================= */}
          {user.role === "patient" && (
            <>
              <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Age" />
              <input type="date" name="birthDate" value={formData.birthDate} onChange={handleChange} />
              <select name="gender" value={formData.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <input type="text" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} placeholder="Blood Group" />
              <input type="text" name="allergies" value={formData.allergies} onChange={handleChange} placeholder="Allergies" />
              <input type="date" name="lastVisit" value={formData.lastVisit} onChange={handleChange} />
            </>
          )}

          {/* ================= IMAGE ================= */}
          <input type="file" name="profilePhoto" onChange={handleChange} accept="image/*" />
          {preview && <img src={preview} alt="Preview" className="profile-preview" />}

          <button onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>

          <button onClick={() => navigate(-1)}>Cancel</button>

        </div>
      </div>
    </div>
  );
};

export default EditProfile;