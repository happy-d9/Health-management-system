const mongoose = require("mongoose");

const AppointmentSlotSchema = new mongoose.Schema({
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },
  day: {
    type: String,
    required: true   
  },
  date: {
    type: Date,
    required: true,
  },
  startTime: String,
  endTime: String,
  isBooked: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("AppointmentSlot", AppointmentSlotSchema);