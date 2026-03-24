import Appointment from "../model/appoinment.js";
import Doctor from "../model/doctor.js";
import AppointmentSlot from "../model/slot.js";

// export const createAppointment = async (req, res) => {
//   try {
//     const { doctorId, slotId, date, time, reason, patientDetails } = req.body;

//     const slot = await AppointmentSlot.findById(slotId);
//     if (!slot || slot.isBooked) {
//       return res.status(400).json({ message: "Slot not available" });
//     }

//     const appointment = await Appointment.create({
//       doctor: doctorId,
//       patient: req.user.id,
//       slot: slotId,
//       date,
//       time,
//       reason,
//       patientDetails,
//       status: "booked"
//     });

//     // ✅ SAFE slot update (NO validation)
//     await AppointmentSlot.updateOne(
//       { _id: slotId },
//       { $set: { isBooked: true } }
//     );

//     res.status(201).json({ appointment });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// export const createAppointment = async (req, res) => {
//   try {
//     const { doctorId, slotId, date, time, reason, patientDetails } = req.body;

//     const slot = await AppointmentSlot.findById(slotId);
//     if (!slot || slot.isBooked) {
//       return res.status(400).json({ message: "Slot not available" });
//     }

//     const appointment = await Appointment.create({
//       doctor: doctorId,
//       patient: req.user.id,
//       slot: slotId,
//       date,
//       time,
//       reason,
//       patientDetails,
//       status: "booked"
//     });

//     await AppointmentSlot.updateOne(
//       { _id: slotId },
//       { $set: { isBooked: true } }
//     );

//     res.status(201).json({ appointment });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const createAppointment = async (req, res) => {
  try {
    const { doctorId, slotId, date, time, reason, patientDetails } = req.body;

    if (!doctorId || !slotId || !date || !time) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const slot = await AppointmentSlot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    if (slot.isBooked) {
      return res.status(400).json({ message: "Slot already booked" });
    }
    if (!slot.date) {
      slot.date = new Date(date);
    }

    const appointment = await Appointment.create({
      doctor: doctorId,
      patient: req.user.id,
      slot: slotId,
      date: new Date(date),
      time,
      reason,
      patientDetails,
    });

    slot.isBooked = true;
    await slot.save();

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    console.error("Create Appointment Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateAppointment = async (req, res) => {
  try {
    const { doctorId, slotId, date, time, reason, patientDetails } = req.body;

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // 🔁 Slot change
    if (slotId && slotId !== appointment.slot.toString()) {

      // free old slot
      await AppointmentSlot.updateOne(
        { _id: appointment.slot },
        { $set: { isBooked: false } }
      );

      // book new slot
      await AppointmentSlot.updateOne(
        { _id: slotId },
        { $set: { isBooked: true } }
      );

      appointment.slot = slotId;
    }

    appointment.doctor = doctorId;
    appointment.date = new Date(date);
    appointment.time = time;
    appointment.reason = reason;
    appointment.patientDetails = patientDetails;

    await appointment.save();

    res.json({ message: "Appointment updated successfully", appointment });

  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getAppointmentById = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id)
    .populate("doctor")
    .populate("slot");

  res.json(appointment);
};

export const getAllAppointment = async (req, res) => {
  const appointments = await Appointment.find()
    .populate("doctor")
    .populate("patient");

  res.json({ appointments });
};


export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.patient.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (appointment.status === "cancelled") {
      return res.status(400).json({ message: "Already cancelled" });
    }

    const slotId = appointment.slot;

    await AppointmentSlot.updateOne(
      { _id: slotId },
      { $set: { isBooked: false } }
    );

    appointment.status = "cancelled";
    await appointment.save();

    res.json({ message: "Appointment cancelled & slot freed" });

  } catch (error) {
    console.error("Cancel Appointment Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
