// const User = require("../models/User");

// // ===================== Get all doctors =====================
// exports.getDoctors = async (req, res) => {
//   try {
//     const doctors = await User.find({ role: "doctor" }).select("-password");
//     res.json(doctors);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error fetching doctors" });
//   }
// };

// // ===================== Get doctor by ID =====================
// exports.getDoctorById = async (req, res) => {
//   try {
//     const doctor = await User.findById(req.params.id).select("-password");
//     if (!doctor) return res.status(404).json({ message: "Doctor not found" });
//     res.json(doctor);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error fetching doctor info" });
//   }
// };

// // ===================== Update doctor =====================
// // exports.updateDoctor = async (req, res) => {
// //   try {
// //     const doctor = await User.findById(req.params.id);
// //     if (!doctor) return res.status(404).json({ message: "Doctor not found" });

// //     // Only admin or the same doctor can update
// //     if (req.user.role !== "admin" && req.user._id.toString() !== doctor._id.toString()) {
// //       return res.status(403).json({ message: "Not authorized to update this profile" });
// //     }

// //     const {
// //       name,
// //       specialization,
// //       bio,
// //       fees,
// //       experience,
// //       profilePhoto,
// //       phone,
// //       personalInfo,
// //       professionInfo,
// //     } = req.body;

// //     if (name) doctor.name = name;
// //     if (specialization) doctor.specialization = specialization;
// //     if (bio) doctor.bio = bio;
// //     // if (fees !== undefined) doctor.fees = fees; 
// //     // if (experience !== undefined) doctor.experience = experience; 

// //     if(experience) doctor.experience=experience;
// //     if(fees) doctor.fees = fees;
// //     if (profilePhoto) doctor.profilePhoto = profilePhoto;
// //     if (phone) doctor.phone = phone;
// //     if (personalInfo) doctor.personalInfo = personalInfo;
// //     if (professionInfo) doctor.professionInfo = professionInfo;

// //     await doctor.save();
// //     res.json(doctor);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error updating doctor" });
// //   }
// // };




// // // ===================== Update Doctor Profile =====================
// // exports.updateDoctor = async (req, res) => {
// //   try {
// //     console.log("REQ.BODY:", req.body);
// //     console.log("REQ.FILE:", req.file);

// //     const doctor = await User.findById(req.params.id);
// //     if (!doctor) return res.status(404).json({ message: "Doctor not found" });

// //     // Authorization: only admin or same doctor
// //     if (req.user.role !== "admin" && req.user._id.toString() !== doctor._id.toString()) {
// //       return res.status(403).json({ message: "Not authorized to update this profile" });
// //     }

// //     const {
// //       name,
// //       email,
// //       specialization,
// //       bio,
// //       phone,
// //       personalInfo,
// //       professionInfo,
// //       experience,
// //       fees,
// //     } = req.body;

// //     // ---------- Update fields safely ----------
// //     if (name !== undefined) doctor.name = name;

// //     if (email !== undefined) {
// //       // Check if email is unique
// //       const existingUser = await User.findOne({ email });
// //       if (existingUser && existingUser._id.toString() !== doctor._id.toString()) {
// //         return res.status(400).json({ message: "Email already exists" });
// //       }
// //       doctor.email = email;
// //     }

// //     if (specialization !== undefined) doctor.specialization = specialization;
// //     if (bio !== undefined) doctor.bio = bio;
// //     if (phone !== undefined) doctor.phone = phone;
// //     if (personalInfo !== undefined) doctor.personalInfo = personalInfo;
// //     if (professionInfo !== undefined) doctor.professionInfo = professionInfo;

// //     // ---------- Experience & Fees validation ----------
// //     if (experience !== undefined && experience !== "") {
// //       const expNum = Number(experience);
// //       if (!isNaN(expNum) && expNum >= 0) doctor.experience = expNum;
// //     }

// //     if (fees !== undefined && fees !== "") {
// //       const feesNum = Number(fees);
// //       if (!isNaN(feesNum) && feesNum >= 0) doctor.fees = feesNum;
// //     }

// //     // ---------- File upload ----------
// //     if (req.file) doctor.profilePhoto = req.file.filename;

// //     // Save updated doctor
// //     await doctor.save();

// //     // Return updated doctor without password
// //     const updatedDoctor = await User.findById(doctor._id).select("-password");
// //     res.json(updatedDoctor);

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error updating doctor" });
// //   }
// // };


// // ===================== Update Doctor Profile =====================
// exports.updateDoctor = async (req, res) => {
//   try {
//     console.log("REQ.BODY:", req.body);
//     console.log("REQ.FILE:", req.file);

//     const doctor = await User.findById(req.params.id);
//     if (!doctor)
//       return res.status(404).json({ message: "Doctor not found" });

//     if (
//       req.user.role !== "admin" &&
//       req.user._id.toString() !== doctor._id.toString()
//     ) {
//       return res
//         .status(403)
//         .json({ message: "Not authorized to update this profile" });
//     }

//     const {
//       name,
//       email,
//       specialization,
//       bio,
//       phone,
//       personalInfo,
//       professionInfo,
//       experience,
//       fees,
//     } = req.body;

//     if (name !== undefined) doctor.name = name;

//     if (email !== undefined) {
//       const existingUser = await User.findOne({ email });
//       if (
//         existingUser &&
//         existingUser._id.toString() !== doctor._id.toString()
//       ) {
//         return res.status(400).json({ message: "Email already exists" });
//       }
//       doctor.email = email;
//     }

//     if (specialization !== undefined) doctor.specialization = specialization;
//     if (bio !== undefined) doctor.bio = bio;
//     if (phone !== undefined) doctor.phone = phone;
//     if (personalInfo !== undefined) doctor.personalInfo = personalInfo;
//     if (professionInfo !== undefined) doctor.professionInfo = professionInfo;

//     if (experience !== undefined && experience !== "") {
//       const expNum = Number(experience);
//       if (!isNaN(expNum) && expNum >= 0) doctor.experience = expNum;
//     }

//     if (fees !== undefined && fees !== "") {
//       const feesNum = Number(fees);
//       if (!isNaN(feesNum) && feesNum >= 0) doctor.fees = feesNum;
//     }

//     // 🔥 FIXED IMAGE SAVE
//     if (req.file) {
//       doctor.profilePhoto = `uploads/${req.file.filename}`;
//     }

//     // await doctor.save();

//     // const updatedDoctor = await User.findById(doctor._id).select("-password");

//     // // 🔥 Send full image URL
//     // updatedDoctor.profilePhotoUrl = updatedDoctor.profilePhoto
//     //   ? `${req.protocol}://${req.get("host")}/${updatedDoctor.profilePhoto}`
//     //   : null;

//     // res.json(updatedDoctor);

//     // Save updated doctor
// await doctor.save();

// // Get fresh doctor without password
// const updatedDoctor = await User.findById(doctor._id).select("-password");

// // ✅ Add full image URL before sending response
// if (updatedDoctor.profilePhoto) {
//   updatedDoctor.profilePhotoUrl =
//     `${req.protocol}://${req.get("host")}/${updatedDoctor.profilePhoto}`;
// }

// res.json(updatedDoctor);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error updating doctor" });
//   }
// };





// // ===================== Delete doctor =====================
// exports.deleteDoctor = async (req, res) => {
//   try {
//     const doctor = await User.findById(req.params.id);
//     if (!doctor) return res.status(404).json({ message: "Doctor not found" });

//     await doctor.remove();
//     res.json({ message: "Doctor deleted" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error deleting doctor" });
//   }
// };

// // ===================== Get doctor medical history =====================
// exports.getDoctorMedicalHistory = async (req, res) => {
//   try {
//     const doctor = await User.findById(req.params.id).select("medicalHistory name");
//     if (!doctor) return res.status(404).json({ message: "Doctor not found" });
//     res.json(doctor.medicalHistory);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error fetching medical history" });
//   }
// };

// // ===================== Add medical history entry (Doctor/Admin) =====================
// exports.addMedicalHistory = async (req, res) => {
//   try {
//     const { patientId } = req.params;
//     const { date, diagnosis, notes, treatment } = req.body;

//     // Only doctor/admin can add
//     if (req.user.role !== "doctor" && req.user.role !== "admin") {
//       return res.status(403).json({ message: "Not authorized" });
//     }

//     const patient = await User.findById(patientId);
//     if (!patient) return res.status(404).json({ message: "Patient not found" });

//     const newHistory = {
//       date: date || Date.now(),
//       doctorName: req.user.name,
//       diagnosis: diagnosis || "Not provided",
//       notes: notes || "Not provided",
//       treatment: treatment || "Not provided",
//     };

//     patient.medicalHistory.push(newHistory);
//     await patient.save();

//     res.json({ message: "Medical history added", history: newHistory });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error adding medical history" });
//   }
// };


// controllers/userController.js

const User = require("../models/User");

// ===================== Get all doctors =====================
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("-password");
    res.json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching doctors" });
  }
};

// ===================== Get doctor by ID =====================
// ===================== Get doctor by ID =====================
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await User.findOne({
      _id: req.params.id,
      role: "doctor",
    }).select("-password");

    if (!doctor)
      return res.status(404).json({ message: "Doctor not found" });

    // Normalize missing fields so frontend always receives something
    const normalizedDoctor = {
      ...doctor.toObject(),
      bio: doctor.bio || "Not provided",
      personalInfo: doctor.personalInfo || "Not provided",
      professionInfo: doctor.professionInfo || "Not provided",
      qualification: doctor.qualification || "N/A",
      hospital: doctor.hospital || "N/A",
      availability: doctor.availability || "N/A",
      specialization: doctor.specialization || "General Practitioner",
      experience: doctor.experience ?? 0,
      consultationFee: doctor.consultationFee ?? 0,
      profilePhoto: doctor.profilePhoto
        ? doctor.profilePhoto.startsWith("http")
          ? doctor.profilePhoto
          : `${req.protocol}://${req.get("host")}/${doctor.profilePhoto}`
        : "/assets/images/default-doctor.png",
    };

    res.json(normalizedDoctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching doctor info" });
  }
};

// ===================== Update Doctor Profile =====================
exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await User.findOne({
      _id: req.params.id,
      role: "doctor",
    });

    if (!doctor)
      return res.status(404).json({ message: "Doctor not found" });

    // Authorization: only admin or the same doctor
    if (
      req.user.role !== "admin" &&
      req.user._id.toString() !== doctor._id.toString()
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this profile" });
    }

    const {
      name,
      email,
      specialization,
      qualification,
      hospital,
      availability,
      bio,
      phone,
      experience,
      consultationFee,
    } = req.body;

    if (name !== undefined) doctor.name = name;

    if (email !== undefined) {
      const existingUser = await User.findOne({ email });
      if (
        existingUser &&
        existingUser._id.toString() !== doctor._id.toString()
      ) {
        return res.status(400).json({ message: "Email already exists" });
      }
      doctor.email = email;
    }

    if (specialization !== undefined)
      doctor.specialization = specialization;

    if (qualification !== undefined)
      doctor.qualification = qualification;

    if (hospital !== undefined) doctor.hospital = hospital;

    if (availability !== undefined) doctor.availability = availability;

    if (bio !== undefined) doctor.bio = bio;

    if (phone !== undefined) doctor.phone = phone;

    if (experience !== undefined) {
      const expNum = Number(experience);
      if (!isNaN(expNum) && expNum >= 0)
        doctor.experience = expNum;
    }

    if (consultationFee !== undefined) {
      const feeNum = Number(consultationFee);
      if (!isNaN(feeNum) && feeNum >= 0)
        doctor.consultationFee = feeNum;
    }

    // Profile photo upload
    if (req.file) {
      doctor.profilePhoto = `uploads/${req.file.filename}`;
    }

    await doctor.save();

    const updatedDoctor = await User.findById(doctor._id).select("-password");

    if (updatedDoctor.profilePhoto) {
      updatedDoctor.profilePhotoUrl =
        `${req.protocol}://${req.get("host")}/${updatedDoctor.profilePhoto}`;
    }

    res.json(updatedDoctor);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error updating doctor" });
  }
};

// ===================== Delete doctor =====================
exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await User.findOne({
      _id: req.params.id,
      role: "doctor",
    });

    if (!doctor)
      return res.status(404).json({ message: "Doctor not found" });

    await doctor.deleteOne();

    res.json({ message: "Doctor deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error deleting doctor" });
  }
};

// ===================== Add Medical History (Patient) =====================
exports.addMedicalHistory = async (req, res) => {
  try {
    const { patientId } = req.params;
    const { date, diagnosis, notes, treatment } = req.body;

    // Only doctor/admin can add medical history
    if (req.user.role !== "doctor" && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const patient = await User.findOne({
      _id: patientId,
      role: "patient",
    });

    if (!patient)
      return res.status(404).json({ message: "Patient not found" });

    const newHistory = {
      date: date || Date.now(),
      doctor: req.user._id, // Store doctor reference
      diagnosis: diagnosis || "",
      notes: notes || "",
      treatment: treatment || "",
    };

    patient.medicalHistory.push(newHistory);
    patient.lastVisit = Date.now();

    await patient.save();

    res.json({
      message: "Medical history added successfully",
      history: newHistory,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error adding medical history" });
  }
};

// ===================== Get Patient Medical History =====================
exports.getPatientMedicalHistory = async (req, res) => {
  try {
    const patient = await User.findOne({
      _id: req.params.patientId,
      role: "patient",
    })
      .select("medicalHistory name")
      .populate("medicalHistory.doctor", "name specialization");

    if (!patient)
      return res.status(404).json({ message: "Patient not found" });

    res.json(patient.medicalHistory);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching medical history" });
  }
};