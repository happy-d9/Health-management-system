// const User = require('../model/user');
// const Doctor = require('../model/doctor');
// const Appointment = require('../model/appoinment');

// exports.getAllDoctors = async (req, res) => {
//   try {
//     const doctors = await Doctor.find().populate('user', '-password');
//     res.json(doctors);
//   } catch (err) {
//     console.error('getAllDoctors error', err);
//     res.status(500).send('Server error');
//   }
// };

// exports.getStats = async (req, res) => {
//   try {
//     const now = new Date();
//     const start = new Date(now.getFullYear(), now.getMonth(), 1); 
//     const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);

//     const monthly = await Appointment.countDocuments({ createdAt: { $gte: start, $lt: end } });
//     const totalDoctors = await Doctor.countDocuments();
//     const totalPatients = await User.countDocuments({ role: 'patient' });
//     const avgPerDoctor = totalDoctors ? (monthly / totalDoctors) : 0;

//     res.json({ monthly, totalDoctors, totalPatients, avgPerDoctor });
//   } catch (err) {
//     console.error('getStats error', err);
//     res.status(500).send('Server error');
//   }
// };

// exports.addDoctorUser = async (req, res) => {
//   try {
//     const { name, email, password, speciality, bio, phone } = req.body;

//     // check if already exists
//     let existing = await User.findOne({ email });
//     if (existing) {
//       return res.status(400).json({ msg: "Email already exists" });
//     }

//     // create user with doctor role
//     const user = new User({
//       name,
//       email,
//       password,       
//       phone,
//       role: "doctor"
//     });

//     await user.save();

//     // create doctor profile
//     const doctor = new Doctor({
//       user: user._id,
//       speciality,
//       bio
//     });

//     await doctor.save();

//     res.json({ msg: "Doctor created successfully", user, doctor });

//   } catch (err) {
//     console.error("Add doctor error", err);
//     res.status(500).json({ msg: "Server error" });
//   }
// };

// export const addDoctor = async (req, res) => {
//   const { name, email, password, specialization } = req.body;
//   const user = await User.create({ name, email, password, role: "doctor" });
//   const doctor = await Doctor.create({ user: user._id, specialization });
//   res.json(doctor);
// };

// export const getDoctors = async (req, res) => {
//   const doctors = await Doctor.find().populate("user");
//   res.json(doctors);
// };

// export const getAllAppointments = async (req, res) => {
//   const apps = await Appointment.find()
//     .populate("patient", "name")
//     .populate("doctor");
//   res.json(apps);
// };

// import User from '../model/user.js';
// import Doctor from '../model/doctor.js';
// import Appointment from '../model/appoinment.js';

// export const getAllDoctors = async (req, res) => {
//   try {
//     const doctors = await Doctor.find().populate('user', '-password');
//     res.json(doctors);
//   } catch (err) {
//     console.error('getAllDoctors error', err);
//     res.status(500).send('Server error');
//   }
// };

// export const getStats = async (req, res) => {
//   try {
//     const now = new Date();
//     const start = new Date(now.getFullYear(), now.getMonth(), 1);
//     const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);

//     const monthly = await Appointment.countDocuments({
//       createdAt: { $gte: start, $lt: end }
//     });

//     const totalDoctors = await Doctor.countDocuments();
//     const totalPatients = await User.countDocuments({ role: 'patient' });
//     const avgPerDoctor = totalDoctors ? monthly / totalDoctors : 0;

//     res.json({ monthly, totalDoctors, totalPatients, avgPerDoctor });
//   } catch (err) {
//     console.error('getStats error', err);
//     res.status(500).send('Server error');
//   }
// };
// export const addDoctorUser = async (req, res) => {
//   try {
//     const { doctorId, email, password } = req.body;

//     const doctor = await Doctor.findById(doctorId);

//     const user = await User.create({
//       name: doctor.name,
//       email,
//       phone: doctor.phone,
//       password: password, 
//       role: "doctor"
//     });

//     doctor.user = user._id;
//     await doctor.save();

//     res.json({ msg: "Doctor login created (NO HASH)" });

//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };



// export const getDoctors = async (req, res) => {
//   const doctors = await Doctor.find().populate("user");
//   res.json(doctors);
// };

// export const getAllAppointments = async (req, res) => {
//   const apps = await Appointment.find()
//     .populate("patient", "name")
//     .populate("doctor");
//   res.json(apps);
// };

// export const addDoctor = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       phone,
//       specialization,
//       experience,
//       fee,
//       hospital,
//       rating,
//       availability
//     } = req.body;

//     const doctor = await Doctor.create({
//       name,
//       email,
//       phone,
//       specialization,
//       experience,
//       fee,
//       hospital,
//       rating,
//       availability
//     });

//     res.status(201).json(doctor);
//   } catch (err) {
//     console.error("addDoctor error:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

const User = require('../model/user');
const Doctor = require('../model/doctor');
const Appointment = require('../model/appoinment');

exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate('user', '-password');
    res.json(doctors);
  } catch (err) {
    console.error('getAllDoctors error', err);
    res.status(500).send('Server error');
  }
};

exports.getStats = async (req, res) => {
  try {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1); 
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const monthly = await Appointment.countDocuments({ createdAt: { $gte: start, $lt: end } });
    const totalDoctors = await Doctor.countDocuments();
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const avgPerDoctor = totalDoctors ? (monthly / totalDoctors) : 0;

    res.json({ monthly, totalDoctors, totalPatients, avgPerDoctor });
  } catch (err) {
    console.error('getStats error', err);
    res.status(500).send('Server error');
  }
};

exports.addDoctorUser = async (req, res) => {
  try {
    const { name, email, password, speciality, bio, phone } = req.body;

    // check if already exists
    let existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    // create user with doctor role
    const user = new User({
      name,
      email,
      password,       
      phone,
      role: "doctor"
    });

    await user.save();

    // create doctor profile
    const doctor = new Doctor({
      user: user._id,
      speciality,
      bio
    });

    await doctor.save();

    res.json({ msg: "Doctor created successfully", user, doctor });

  } catch (err) {
    console.error("Add doctor error", err);
    res.status(500).json({ msg: "Server error" });
  }
};
