// const mongoose = require("mongoose");
// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const path = require("path");
// const fs = require("fs");


// // ================== Get All Patients ==================
// exports.getPatients = async (req, res) => {
//   try {
//     const role = req.user.role.toLowerCase();

//     if (role !== "admin" && role !== "doctor") {
//       return res.status(403).json({ message: "Admin or Doctor only" });
//     }

//     const patients = await User.find({ role: "patient" }).select("-password");

//     res.json(patients);
//   } catch (err) {
//     console.error("Get patients error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // ================== Get Patient By ID ==================
// exports.getPatientById = async (req, res) => {
//   try {
//     const patient = await User.findById(req.params.id).select("-password");

//     if (!patient) {
//       return res.status(404).json({ message: "Patient not found" });
//     }

//     const role = req.user.role.toLowerCase();

//     if (
//       role !== "admin" &&
//       role !== "doctor" &&
//       req.user._id.toString() !== patient._id.toString()
//     ) {
//       return res.status(403).json({
//         message: "Not authorized to view this profile",
//       });
//     }

//     res.json(patient);
//   } catch (err) {
//     console.error("Get patient by ID error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // ================== Create Patient ==================
// exports.createPatient = async (req, res) => {
//   try {
//     if (req.user.role.toLowerCase() !== "admin") {
//       return res.status(403).json({ message: "Admin only" });
//     }

//     const {
//       name,
//       email,
//       password,
//       phone,
//       bio,
//       personalInfo,
//       professionInfo,
//     } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({
//         message: "Name, email, and password are required",
//       });
//     }

//     const newPatient = new User({
//       name,
//       email,
//       password, // Let pre-save hook hash it
//       phone: phone || "",
//       bio: bio || "",
//       personalInfo: personalInfo || "",
//       professionInfo: professionInfo || "",
//       role: "patient",
//     });

//     if (req.file) {
//       newPatient.profilePhoto = `uploads/${req.file.filename}`;
//     }

//     await newPatient.save();

//     res.status(201).json(newPatient);
//   } catch (err) {
//     console.error("Create patient error:", err);
//     res.status(500).json({
//       message: "Server error",
//       error: err.message,
//     });
//   }
// };


// // ================== Update Patient ==================
// exports.updatePatient = async (req, res) => {
//   try {
//     const patient = await User.findById(req.params.id);

//     if (!patient) {
//       return res.status(404).json({ message: "Patient not found" });
//     }

//     const role = req.user.role.toLowerCase();

//     if (
//       role !== "admin" &&
//       req.user._id.toString() !== patient._id.toString()
//     ) {
//       return res.status(403).json({
//         message: "Not authorized to update this profile",
//       });
//     }

//     const { name, bio, phone, personalInfo, professionInfo } = req.body;

//     if (name !== undefined) patient.name = name;
//     if (bio !== undefined) patient.bio = bio;
//     if (phone !== undefined) patient.phone = phone;
//     if (personalInfo !== undefined) patient.personalInfo = personalInfo;
//     if (professionInfo !== undefined) patient.professionInfo = professionInfo;

//     if (req.file) {
//       if (patient.profilePhoto) {
//         const oldPhotoPath = path.join(__dirname, "..", patient.profilePhoto);

//         if (fs.existsSync(oldPhotoPath)) {
//           fs.unlinkSync(oldPhotoPath);
//         }
//       }

//       patient.profilePhoto = `uploads/${req.file.filename}`;
//     }

//     await patient.save();

//     res.json(patient);
//   } catch (err) {
//     console.error("Update patient error:", err);
//     res.status(500).json({
//       message: "Server error",
//       error: err.message,
//     });
//   }
// };


// // ================== Delete Patient ==================
// exports.deletePatient = async (req, res) => {
//   try {
//     if (req.user.role.toLowerCase() !== "admin") {
//       return res.status(403).json({ message: "Admin only" });
//     }

//     const patient = await User.findById(req.params.id);

//     if (!patient) {
//       return res.status(404).json({ message: "Patient not found" });
//     }

//     if (patient.profilePhoto) {
//       const photoPath = path.join(__dirname, "..", patient.profilePhoto);

//       if (fs.existsSync(photoPath)) {
//         fs.unlinkSync(photoPath);
//       }
//     }

//     await patient.deleteOne();

//     res.json({ message: "Patient deleted" });
//   } catch (err) {
//     console.error("Delete patient error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // ================== Get Patient Medical History ==================
// exports.getPatientHistory = async (req, res) => {
//   try {
//     const patient = await User.findById(req.params.id).select("medicalHistory");

//     if (!patient) {
//       return res.status(404).json({ message: "Patient not found" });
//     }

//     const role = req.user.role.toLowerCase();

//     if (
//       role === "patient" &&
//       req.user._id.toString() !== patient._id.toString()
//     ) {
//       return res.status(403).json({
//         message: "Access denied: view your own history only",
//       });
//     }

//     res.json(patient.medicalHistory || []);
//   } catch (err) {
//     console.error("Get patient history error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // ================== Add Patient Medical History ==================
// exports.addPatientHistory = async (req, res) => {
//   try {
//     const patient = await User.findById(req.params.id);

//     if (!patient) {
//       return res.status(404).json({ message: "Patient not found" });
//     }

//     const role = req.user.role.toLowerCase();

//     if (role !== "admin" && role !== "doctor") {
//       return res.status(403).json({
//         message: "Only doctor or admin can add medical history",
//       });
//     }

//     const { date, diagnosis, notes, treatment } = req.body;

//     if (!diagnosis || !notes || !treatment) {
//       return res.status(400).json({
//         message: "Diagnosis, treatment and notes are required",
//       });
//     }

//     const newHistory = {
//       _id: new mongoose.Types.ObjectId(),
//       date: date ? new Date(date) : new Date(),
//       doctorName: req.user.name || "Unknown",
//       diagnosis,
//       treatment,
//       notes,
//     };

//     patient.medicalHistory.push(newHistory);

//     await patient.save();

//     res.status(201).json({
//       message: "Medical history added",
//       history: newHistory,
//     });
//   } catch (err) {
//     console.error("Add patient history error:", err);
//     res.status(500).json({
//       message: "Server error",
//       error: err.message,
//     });
//   }
// };




// controllers/patientController.js

const mongoose = require("mongoose");
const User = require("../models/User");
const path = require("path");
const fs = require("fs");

// ================== Get All Patients ==================
exports.getPatients = async (req, res) => {
  try {
    const role = req.user.role.toLowerCase();

    if (role !== "admin" && role !== "doctor") {
      return res.status(403).json({ message: "Admin or Doctor only" });
    }

    const patients = await User.find({ role: "patient" }).select("-password");

    res.json(patients);
  } catch (err) {
    console.error("Get patients error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== Get Patient By ID ==================
exports.getPatientById = async (req, res) => {
  try {
    const patient = await User.findById(req.params.id).select("-password");

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const role = req.user.role.toLowerCase();

    if (
      role !== "admin" &&
      role !== "doctor" &&
      req.user._id.toString() !== patient._id.toString()
    ) {
      return res.status(403).json({
        message: "Not authorized to view this profile",
      });
    }

    res.json(patient);
  } catch (err) {
    console.error("Get patient by ID error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== Create Patient ==================
exports.createPatient = async (req, res) => {
  try {
    if (req.user.role.toLowerCase() !== "admin") {
      return res.status(403).json({ message: "Admin only" });
    }

    const {
      name,
      email,
      password,
      phone,
      bio,
      personalInfo,
      professionInfo,
      age,
      birthDate,
      gender,
      bloodGroup,
      allergies,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    const newPatient = new User({
      name,
      email,
      password, // hashed automatically by pre-save hook
      phone: phone || "",
      bio: bio || "",
      birthDate,
      personalInfo: personalInfo || "",
      professionInfo: professionInfo || "",
      role: "patient",
      age: age || null,
      gender: gender || null,
      bloodGroup: bloodGroup || null,
      allergies: allergies || "",
      lastVisit,
    });

    if (req.file) {
      newPatient.profilePhoto = `uploads/${req.file.filename}`;
    }

    await newPatient.save();

    res.status(201).json(newPatient);
  } catch (err) {
    console.error("Create patient error:", err);
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

// ================== Update Patient ==================
// ================== Update Patient ==================
exports.updatePatient = async (req, res) => {
  try {
    // 1️⃣ Find patient by ID
    const patient = await User.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const role = req.user.role.toLowerCase();

    // 2️⃣ Only admin or the same patient can update
    if (
      role !== "admin" &&
      req.user._id.toString() !== patient._id.toString()
    ) {
      return res.status(403).json({
        message: "Not authorized to update this profile",
      });
    }

    // 3️⃣ Destructure fields safely
    const {
      name,
      bio,
      phone,
      personalInfo,
      professionInfo,
      birthDate,
      age,
      gender,
      bloodGroup,
      allergies,
      lastVisit,
    } = req.body;

    // 4️⃣ Update only if value is valid (NO empty string issues)

    if (name !== undefined) {
      patient.name = name;
    }

    if (bio !== undefined) {
      patient.bio = bio;
    }

    if (phone !== undefined) {
      patient.phone = phone;
    }

    if (personalInfo !== undefined) {
      patient.personalInfo = personalInfo;
    }

    if (professionInfo !== undefined) {
      patient.professionInfo = professionInfo;
    }

    // ✅ Birth Date
    if (birthDate !== undefined && birthDate !== "") {
      patient.birthDate = new Date(birthDate);
    }

    // ✅ Age (only if valid number)
    if (age !== undefined && age !== "") {
      const ageNumber = Number(age);
      if (!isNaN(ageNumber) && ageNumber >= 0) {
        patient.age = ageNumber;
      }
    }

    // ✅ Gender (FIXED ENUM ERROR HERE)
    if (gender !== undefined && gender !== "") {
      patient.gender = gender;
    }

    // ✅ Blood Group
    if (bloodGroup !== undefined && bloodGroup !== "") {
      patient.bloodGroup = bloodGroup;
    }

    // ✅ Allergies
    if (allergies !== undefined) {
      patient.allergies = allergies;
    }

    // ✅ Last Visit
    if (lastVisit !== undefined && lastVisit !== "") {
      patient.lastVisit = new Date(lastVisit);
    }

    // 5️⃣ Handle profile photo upload
    if (req.file) {
      // Remove old photo if exists
      if (patient.profilePhoto) {
        const oldPhotoPath = path.join(__dirname, "..", patient.profilePhoto);
        if (fs.existsSync(oldPhotoPath)) {
          fs.unlinkSync(oldPhotoPath);
        }
      }

      patient.profilePhoto = `uploads/${req.file.filename}`;
    }

    // 6️⃣ Save updated patient
    await patient.save();

    // 7️⃣ Return updated data (hide password)
    const updatedPatient = await User.findById(patient._id).select("-password");

    res.json(updatedPatient);

  } catch (err) {
    console.error("Update patient error:", err);

    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};
// ================== Delete Patient ==================
exports.deletePatient = async (req, res) => {
  try {
    if (req.user.role.toLowerCase() !== "admin") {
      return res.status(403).json({ message: "Admin only" });
    }

    const patient = await User.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    // Delete profile photo
    if (patient.profilePhoto) {
      const photoPath = path.join(__dirname, "..", patient.profilePhoto);
      if (fs.existsSync(photoPath)) {
        fs.unlinkSync(photoPath);
      }
    }

    await patient.deleteOne();

    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    console.error("Delete patient error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== Get Patient Medical History ==================
exports.getPatientHistory = async (req, res) => {
  try {
    const patient = await User.findById(req.params.id)
      .select("medicalHistory name")
      .populate("medicalHistory.doctor", "name specialization");

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const role = req.user.role.toLowerCase();

    if (role === "patient" && req.user._id.toString() !== patient._id.toString()) {
      return res.status(403).json({
        message: "Access denied: view your own history only",
      });
    }

    res.json(patient.medicalHistory || []);
  } catch (err) {
    console.error("Get patient history error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== Add Patient Medical History ==================
exports.addPatientHistory = async (req, res) => {
  try {
    const patient = await User.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const role = req.user.role.toLowerCase();

    if (role !== "admin" && role !== "doctor") {
      return res.status(403).json({
        message: "Only doctor or admin can add medical history",
      });
    }

    const { date, diagnosis, notes, treatment } = req.body;

    if (!diagnosis || !treatment) {
      return res.status(400).json({
        message: "Diagnosis and treatment are required",
      });
    }

    const newHistory = {
      _id: new mongoose.Types.ObjectId(),
      date: date ? new Date(date) : new Date(),
      doctor: req.user._id, // store doctor reference
      diagnosis,
      treatment,
      notes: notes || "",
    };

    patient.medicalHistory.push(newHistory);
    patient.lastVisit = new Date();

    await patient.save();

    res.status(201).json({
      message: "Medical history added successfully",
      history: newHistory,
    });
  } catch (err) {
    console.error("Add patient history error:", err);
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};