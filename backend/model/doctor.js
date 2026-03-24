const mongoose = require("mongoose");

const SlotRangeSchema = new mongoose.Schema({
  startTime: { type: String },
  endTime: { type: String },
});

const AvailabilitySchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    required: true
  },
  slots: {
    type: [SlotRangeSchema],
    default: []
  }
});

const DoctorSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  name: { type: String },
  email: { type: String },
  phone: { type: String },
  specialization: { type: String },
  experience: { type: Number },
  fee: { type: Number },
  hospital: { type: String },
  rating: { type: Number },
  doctor_img: { type: String },
  availability: [AvailabilitySchema],
});

module.exports = mongoose.model("Doctor", DoctorSchema);

// const mongoose = require("mongoose");

// const SlotRangeSchema = new mongoose.Schema({
//   startTime: { type: String },
//   endTime: { type: String },
// });

// const AvailabilitySchema = new mongoose.Schema({
//   day: {
//     type: String,
//     enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
//     required: true
//   },
//   slots: {
//     type: [SlotRangeSchema],
//     default: []
//   }
// });


// const DoctorSchema = new mongoose.Schema({
//   name: { type: String },
//   email: { type: String },
//   phone: { type: String },
//   specialization: { type: String },
//   experience: { type: Number },
//   fee: { type: Number },
//   hospital: { type: String },
//   rating: { type: Number },
//   doctor_img: { type: String },
//   availability: [AvailabilitySchema],
// });

// module.exports = mongoose.model("Doctor", DoctorSchema);