const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor",
        required: true,
    },
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    slot: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "AppointmentSlot",
        required: true,
    },
    date: { type: Date, required: true },
    time: String,
    patientDetails: {
        fullName: String,
        email: String,
        phone: String,
        age: Number,
        gender: String,
        address: String
    },
    status: {
        type: String,
        enum: ['booked', 'cancelled', 'completed'],
        default: 'booked'
    },
    reason: { type: String },

    // Doctor Side Add
     doctorNotes: String,

  medicines: [
    {
      name: String,
      dosage: String,
      duration: String,
      instructions: String
    }
  ]
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
