
// import axios from "../../app/axiosConfig";


// const normalizeProfilePhoto = (data) => {
//   if (!data) return "/assets/images/default-doctor.png"; 

//   // Use profilePhotoUrl if available
//   if (data.profilePhotoUrl) {
//     return data.profilePhotoUrl + "?t=" + Date.now();
//   }

//   // Else use uploaded profilePhoto
//   if (data.profilePhoto) {
//     return `http://localhost:5000/${data.profilePhoto}?t=${Date.now()}`;
//   }

//   // Fallback default image
//   return "/assets/images/default-doctor.png";
// };

// const ProfileService = {
//   // 🔹 Get logged-in user profile
//   getProfile: async () => {
//     try {
//       const response = await axios.get("/patients/me"); // adjust route if needed
//       const data = response.data;

//       // Normalize profile photo
//       if (data) data.profilePhoto = normalizeProfilePhoto(data);

//       return data;
//     } catch (err) {
//       console.error(
//         "❌ ProfileService.getProfile error:",
//         err.response?.data || err.message
//       );
//       throw new Error(
//         (err.response && err.response.data && err.response.data.message) ||
//           err.message ||
//           "Failed to fetch profile"
//       );
//     }
//   },

//   // 🔹 Update user profile (doctor or patient)
//   updateProfile: async (formData, userId, role) => {
//     if (!userId) throw new Error("User ID is required");

//     // Choose route based on role
//     const route =
//       role === "doctor" ? `/doctors/${userId}` : `/patients/${userId}`;

//     try {
//       const response = await axios.put(route, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       const data = response.data;

//       // Normalize profile photo after update
//       if (data) data.profilePhoto = normalizeProfilePhoto(data);

//       return data;
//     } catch (err) {
//       console.error(
//         " ProfileService.updateProfile error:",
//         err.response?.data || err.message
//       );
//       throw new Error(
//         (err.response && err.response.data && err.response.data.message) ||
//           err.message ||
//           "Failed to update profile"
//       );
//     }
//   },

//   // 🔹 Get doctor profile by ID (supports abort signal)
//   getDoctorProfile: async (doctorId, signal) => {
//     if (!doctorId) throw new Error("Doctor ID is required");

//     try {
//       const response = await axios.get(`/doctors/${doctorId}`, { signal });
//       const data = response.data;

//       // Normalize profile photo
//       if (data) data.profilePhoto = normalizeProfilePhoto(data);

//       return data;
//     } catch (err) {
//       console.error(" getDoctorProfile error:", err);
//       throw err; // propagate error to caller
//     }
//   },

//   // 🔹 Get patient profile by ID
//   getPatientProfile: async (patientId) => {
//     if (!patientId) throw new Error("Patient ID is required");

//     try {
//       const response = await axios.get(`/patients/${patientId}`);
//       const data = response.data;

//       // Normalize profile photo
//       if (data) data.profilePhoto = normalizeProfilePhoto(data);

//       return data;
//     } catch (err) {
//       console.error(
//         " ProfileService.getPatientProfile error:",
//         err.response?.data || err.message
//       );
//       throw new Error(
//         (err.response && err.response.data && err.response.data.message) ||
//           err.message ||
//           "Failed to fetch patient profile"
//       );
//     }
//   },
// };

// export default ProfileService;

import axios from "../../app/axiosConfig";

const normalizeProfilePhoto = (data) => {
  if (!data) return "/assets/images/default-doctor.png";

  // 1️⃣ If backend already sends full URL
  if (data.profilePhoto?.startsWith("http")) {
    return data.profilePhoto + "?t=" + Date.now();
  }

  // 2️⃣ If backend sends relative path (uploads/xxx.jpg)
  if (data.profilePhoto) {
    return `http://localhost:5000/${data.profilePhoto}?t=${Date.now()}`;
  }

  // 3️⃣ Fallback
  return "/assets/images/default-doctor.png";
};

const ProfileService = {

  // ================= GET LOGGED USER =================
  getProfile: async () => {
    try {
      const response = await axios.get("/patients/me");
      const data = response.data;

      if (data) {
        data.profilePhoto = normalizeProfilePhoto(data);
      }

      return data;

    } catch (err) {
      console.error("ProfileService.getProfile error:",
        err.response?.data || err.message);

      throw new Error(
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch profile"
      );
    }
  },

  // ================= UPDATE PROFILE =================
  updateProfile: async (formData, userId, role) => {
    if (!userId) throw new Error("User ID is required");

    const route =
      role === "doctor"
        ? `/doctors/${userId}`
        : `/patients/${userId}`;

    try {
      const response = await axios.put(route, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const data = response.data;

      if (data) {
        data.profilePhoto = normalizeProfilePhoto(data);
      }

      return data;

    } catch (err) {
      console.error("ProfileService.updateProfile error:",
        err.response?.data || err.message);

      throw new Error(
        err.response?.data?.message ||
        err.message ||
        "Failed to update profile"
      );
    }
  },

  // ================= GET DOCTOR =================
  getDoctorProfile: async (doctorId, signal) => {
    if (!doctorId) throw new Error("Doctor ID is required");

    try {
      const response = await axios.get(`/doctors/${doctorId}`, { signal });
      const data = response.data;

      if (data) {
        data.profilePhoto = normalizeProfilePhoto(data);
      }

      return data;

    } catch (err) {
      console.error("getDoctorProfile error:", err);
      throw err;
    }
  },

  // ================= GET PATIENT =================
  getPatientProfile: async (patientId) => {
    if (!patientId) throw new Error("Patient ID is required");

    try {
      const response = await axios.get(`/patients/${patientId}`);
      const data = response.data;

      if (data) {
        data.profilePhoto = normalizeProfilePhoto(data);
      }

      return data;

    } catch (err) {
      console.error("ProfileService.getPatientProfile error:",
        err.response?.data || err.message);

      throw new Error(
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch patient profile"
      );
    }
  },
};

export default ProfileService;