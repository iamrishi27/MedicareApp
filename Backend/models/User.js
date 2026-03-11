// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// // ===================== User Schema =====================
// const UserSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
//     role: { type: String, enum: ["patient", "doctor", "admin"], required: true },

    
//     specialization: { type: String },
   
//     experience: { type: Number, default: 0 }, 
// fees: { type: Number, default: 0 },       

//     // Common fields
//     profilePhoto: { type: String },
//     bio: { type: String },
//     phone: { type: String },
//     personalInfo: { type: String },
//     professionInfo: { type: String },

//     // Patient-specific fields
//     medicalHistory: [
//       new mongoose.Schema(
//         {
//           date: { type: Date, default: Date.now },
//           doctorName: { type: String, default: "Unknown" },
//           diagnosis: { type: String, default: "Not provided" },
//           notes: { type: String, default: "Not provided" },
//           treatment: { type: String, default: "Not provided" },
//         },
//         { _id: true } 
//       ),
//     ],
//   },
//   { timestamps: true }
// );

// // ===================== Password Hashing =====================
// UserSchema.pre("save", async function () {
//   if (!this.isModified("password")) return;
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
// });

// // ===================== Compare Password =====================
// UserSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// // ===================== Safe Registration =====================
// UserSchema.statics.registerSafe = async function (userData) {
//   const { email } = userData;
//   const existingUser = await this.findOne({ email });
//   if (existingUser) throw new Error("User already exists");

//   const user = new this(userData);
//   await user.save();
//   return user;
// };

// // ===================== Export Model =====================
// const User = mongoose.model("User", UserSchema);
// module.exports = User;

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// ===================== User Schema =====================
const UserSchema = new mongoose.Schema(
  {
    // ===================== Common Fields =====================
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["patient", "doctor", "admin"],
      required: true,
    },

    phone: { type: String },
    profilePhoto: { type: String },
    // In models/User.js
birthDate: { type: Date }, // add this under patient-specific fields
    bio: { type: String },

    // ===================== Doctor Specific Fields =====================
    specialization: { type: String }, // Cardiologist
    qualification: { type: String }, // MBBS, MD
    experience: { type: Number, default: 0 }, // 12 years
    hospital: { type: String }, // City Heart Clinic
    consultationFee: { type: Number, default: 0 }, // 800
    availability: { type: String }, // Mon–Sat (10 AM – 4 PM)

    // ===================== Patient Specific Fields =====================
    age: { type: Number },
    gender: { type: String, enum: ["Male", "Female", "Other"] },
    bloodGroup: { type: String }, // B+
    allergies: { type: String },
    lastVisit: { type: Date },

    medicalHistory: [
      {
        date: { type: Date, default: Date.now },
        doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        diagnosis: { type: String },
        notes: { type: String },
        treatment: { type: String },
      },
    ],
  },
  { timestamps: true }
);

// ===================== Password Hashing =====================
UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// ===================== Compare Password =====================
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// ===================== Safe Registration =====================
UserSchema.statics.registerSafe = async function (userData) {
  const { email } = userData;
  const existingUser = await this.findOne({ email });
  if (existingUser) throw new Error("User already exists");

  const user = new this(userData);
  await user.save();
  return user;
};

// ===================== Export Model =====================
const User = mongoose.model("User", UserSchema);
module.exports = User;