import mongoose from "mongoose";

const PatientSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  fullName: String,
  email: String,
  dateOfBirth: Date,
  gender: String,
  phoneNumber: String,
  address: String,
  bloodGroup: String,
  height: Number,
  weight: Number,
  allergies: String,
  medicalConditions: String,
  emergencyContactName: String,
  emergencyContactPhone: String,
  profileImage: String,
}, { timestamps: true });

export default mongoose.model("Patient", PatientSchema);
