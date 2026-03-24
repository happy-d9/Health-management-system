import Appointment from "../model/appoinment.js";
import Doctor from "../model/doctor.js";
import Patient from "../model/patient.js";

export const bookAppointment = async (req, res) => {
  // try {
  //   const { doctorId, time, reason } = req.body;

  //   const doctor = await Doctor.findById(doctorId);
  //   if (!doctor) return res.status(404).json({ msg: "Doctor not found" });

  //   const appointment = new Appointment({
  //     patient: req.user.id,
  //     doctor: doctor._id,
  //     time,
  //     reason,
  //   });

  //   await appointment.save();
  //   res.json(appointment);
  // } catch (err) {
  //   console.error("bookAppointment error", err);
  //   res.status(500).send("Server error");
  // }

  try {
    const { doctorId, date, time, reason, patientDetails } = req.body;
    if (!doctorId || !date || !time) {
      return res.status(400).json({ msg: "Doctor, date, time required" });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ msg: "Doctor not found" });

    const appointment = new Appointment({
      patient: req.user.id,
      doctor: doctor._id,
      date,
      time,
      reason,
      patientDetails,
      status: "booked",
    });

    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    console.error("bookAppointment error:", err);
    res.status(500).send("Server error");
  }
};

export const getMyAppointments = async (req, res) => {
  // try {
  //   const appointments = await Appointment.find({
  //     patient: req.user.id,
  //   })
  //     .populate("doctor")
  //     .sort({ date: -1 });

  //   res.json(appointments);
  // } catch {
  //   res.status(500).json({ message: "Failed to fetch appointments" });
  // }

  const appointments = await Appointment.find({
    patient: req.user.id
  })
    .populate("doctor")
    .sort({ date: -1 });

  res.json(appointments);
};

export const upcomingAppointment = async (req, res) => {
  // try {
  //   const today = new Date();

  //   const appointments = await Appointment.find({
  //     patient: req.user.id,
  //     date: { $gte: today },
  //   })
  //     .populate("doctor")
  //     .sort({ date: 1 });
  //   res.json(appointments);
  // } catch {
  //   res.status(500).json({ message: "Failed to fetch appointments" });
  // }
  try {
    const appointments = await Appointment.find({
      patient: req.user.id,
    }).populate("doctor")
      .sort({ date: 1 });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
};

export const getProfile = async (req, res) => {
  try {
    let profile = await Patient.findOne({ user: req.user._id });

    if (!profile) {
      profile = await Patient.create({ user: req.user._id });
    }

    res.status(200).json(profile);
  } catch (err) {
    console.error("getProfile error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createOrUpdateProfile = async (req, res) => {
  try {
    const { body, files } = req;

    console.log("BODY:", body);
    console.log("FILES:", files);

    const profileImage =
      files?.profileImage?.[0]?.filename;

    const data = {
      ...body,
    };

    if (profileImage) {
      data.profileImage = profileImage;
    }

    const profile = await Patient.findOneAndUpdate(
      { user: req.user._id },
      { $set: { ...data, user: req.user._id } },
      { new: true, upsert: true }
    );

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("PROFILE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};
