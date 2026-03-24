// const Doctor = require("../model/doctor");
// const AppointmentSlot = require("../model/slot");
// const generateSlots = require("../utils/slotgenerate");

// exports.createDoctor = async (req, res) => {
//   try {
//     const { body, files } = req;
//     const singleImage = files?.doctor_img?.[0]?.filename || null;
//     const doctor = await Doctor.create({
//       ...body,
//       doctor_img: singleImage
//     });


//     for (const dayData of req.body.availability) {
//       for (const range of dayData.slots) {
//         const slots = generateSlots(range.startTime, range.endTime);

//         for (const slot of slots) {
//           await AppointmentSlot.create({
//             doctor: doctor._id,
//             day: dayData.day,
//             startTime: slot.startTime,
//             endTime: slot.endTime,
//           });
//         }
//       }
//     }

//     res.status(200).json({
//       message: "Doctor added & 30-minute slots generated",
      
//     });
//   } catch (err) {
//     console.log(err);
    
//     res.status(500).json({ msg: err.message });
//   }
// };

// exports.getAllDoctors = async (req, res) => {
//   const doctors = await Doctor.find();
//   console.log(doctors);
  
//   res.json(doctors);  
// };
// exports.getDoctorById = async (req, res) => {
//   try {
//     const doctor = await Doctor.findById(req.params.id);
//     if (!doctor) {
//       return res.status(404).json({ message: "Doctor not found" });
//     }
//     res.json(doctor);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// exports.updateDoctor = async (req, res) => {
//   try {
//     var id = req.params.id;
//     var data = await Doctor.findByIdAndUpdate(id, req.body);
//     res.status(200).json({
//       status: "customer Update Successfully",
//       data
//     })
//   } catch (error) {
//     res.status(500).json({ status: "Error", message: error.message });
//   }
// };









// controller/doctorController.js
const Doctor = require("../model/doctor");
const AppointmentSlot = require("../model/slot");
const generateSlots = require("../utils/slotgenerate");

// exports.createDoctor = async (req, res) => {
//   try {
//     let { body, files } = req;

//     // ✅ FIX: parse availability (FormData sends string)
//     if (body.availability) {
//       body.availability = JSON.parse(body.availability);
//     }

//     const singleImage = files?.doctor_img?.[0]?.filename || null;

//     // ✅ IMPORTANT: add user manually (for now static or from token)
//     const doctor = await Doctor.create({
//       ...body,
//       user: body.user, // 👈 REQUIRED
//       doctor_img: singleImage
//     });

//     // ✅ OPTIMIZED: bulk insert slots
//     let allSlots = [];

//     for (const dayData of body.availability) {
//       for (const range of dayData.slots) {
//         const slots = generateSlots(range.startTime, range.endTime);

//         for (const slot of slots) {
//           allSlots.push({
//             doctor: doctor._id,
//             day: dayData.day,
//             startTime: slot.startTime,
//             endTime: slot.endTime,
//           });
//         }
//       }
//     }

//     if (allSlots.length > 0) {
//       await AppointmentSlot.insertMany(allSlots); // 🚀 FAST
//     }

//     res.status(200).json({
//       message: "Doctor added & slots generated",
//       doctor
//     });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ msg: err.message });
//   }
// };
const mongoose = require("mongoose");

exports.createDoctor = async (req, res) => {
  try {
    let { body, files } = req;

    if (body.availability) {
      body.availability = JSON.parse(body.availability);
    }

    // ✅ FIX ObjectId
    if (!mongoose.Types.ObjectId.isValid(body.user)) {
      return res.status(400).json({ msg: "Invalid user ID" });
    }

    const doctor = await Doctor.create({
      ...body,
      user: new mongoose.Types.ObjectId(body.user),
      doctor_img: files?.doctor_img?.[0]?.filename || null
    });

    res.json({ message: "Doctor created", doctor });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
exports.getAllDoctors = async (req, res) => {
  const doctors = await Doctor.find();
  res.json(doctors);
};

exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const id = req.params.id;

    let body = req.body;

    if (body.availability) {
      body.availability = JSON.parse(body.availability);
    }

    const updated = await Doctor.findByIdAndUpdate(id, body, { new: true });

    res.status(200).json({
      status: "Doctor Updated Successfully",
      data: updated
    });

  } catch (error) {
    res.status(500).json({ status: "Error", message: error.message });
  }
};







// // const Appoinment = require("../model/appoinment");
// // const Doctor = require("../model/doctor");
// // const AppointmentSlot = require("../model/slot");
// // const generateSlots = require("../utils/slotgenerate");

// // exports.createDoctor = async (req, res) => {
// //   try {
// //     const { body, files } = req;
// //     const singleImage = files?.doctor_img?.[0]?.filename || null;
// //     const doctor = await Doctor.create({
// //       ...body,
// //       doctor_img: singleImage
// //     });


// //     for (const dayData of req.body.availability) {
// //       for (const range of dayData.slots) {
// //         const slots = generateSlots(range.startTime, range.endTime);

// //         for (const slot of slots) {
// //           await AppointmentSlot.create({
// //             doctor: doctor._id,
// //             day: dayData.day,
// //             startTime: slot.startTime,
// //             endTime: slot.endTime,
// //           });
// //         }
// //       }
// //     }

// //     res.status(200).json({
// //       message: "Doctor added & 30-minute slots generated",
      
// //     });
// //   } catch (err) {
// //     res.status(500).json({ msg: err.message });
// //   }
// // };

// // exports.getAllDoctors = async (req, res) => {
// //   const doctors = await Doctor.find();
// //   res.json(doctors);
// // };
// // exports.getDoctorById = async (req, res) => {
// //   try {
// //     const doctor = await Doctor.findById(req.params.id);
// //     if (!doctor) {
// //       return res.status(404).json({ message: "Doctor not found" });
// //     }
// //     res.json(doctor);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };

// // exports.updateDoctor = async (req, res) => {
// //   try {
// //     var id = req.params.id;
// //     var data = await Doctor.findByIdAndUpdate(id, req.body);
// //     res.status(200).json({
// //       status: "customer Update Successfully",
// //       data
// //     })
// //   } catch (error) {
// //     res.status(500).json({ status: "Error", message: error.message });
// //   }
// // };

// // exports.getDoctorAppointments = async (req, res) => {
// //   try {
// //     // logged in user
// //     const userId = req.user._id;

// //     // find doctor profile
// //     const doctor = await Doctor.findOne({ doctor: userId });
// //     if (!doctor) {
// //       return res.status(404).json({ message: "Doctor profile not found" });
// //     }

// //     const appointments = await Appointment.find({ doctor: doctor._id })
// //       .populate("patient", "name email phone")
// //       .populate("slot")
// //       .sort({ date: -1 });

// //     res.json(appointments);

// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };

// // exports.doctorCancelAppointment = async (req, res) => {
// //   const appointment = await Appoinment.findById(req.params.id);
// //   if (!appointment) {
// //     return res.status(404).json({ message: "Appointment not found" });
// //   }

// //   await AppointmentSlot.updateOne(
// //     { _id: appointment.slot },
// //     { $set: { isBooked: false } }
// //   );

// //   appointment.status = "cancelled";
// //   await appointment.save();

// //   res.json({ message: "Appointment cancelled" });
// // };
// // exports.completeAppointment = async (req, res) => {
// //   try {
// //     const { doctorNotes, medicines } = req.body;

// //     const appointment = await Appoinment.findById(req.params.id);
// //     if (!appointment) {
// //       return res.status(404).json({ message: "Appointment not found" });
// //     }

// //     appointment.status = "completed";
// //     appointment.doctorNotes = doctorNotes;
// //     appointment.medicines = medicines;

// //     await appointment.save();

// //     res.json({
// //       message: "Appointment completed",
// //       appointment
// //     });

// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };

// // export const myAppointments = async (req, res) => {
// //   const doctor = await Doctor.findOne({ user: req.user._id });
// //   const apps = await Appoinment.find({ doctor: doctor._id })
// //     .populate("patient", "name");
// //   res.json(apps);
// // };

// import Doctor from "../model/doctor.js";
// import generateSlots from "../utils/slotgenerate.js";
// import Appointment from "../model/appoinment.js";
// import AppointmentSlot from "../model/slot.js";

// // export const createDoctor = async (req, res) => {
// //   try {
// //     const { body, files } = req;
// //     const singleImage = files?.doctor_img?.[0]?.filename || null;

// //     const doctor = await Doctor.create({
// //       ...body,
// //       doctor_img: singleImage
// //     });

// //     // Generate slots
// //     for (const dayData of body.availability || []) {
// //       for (const range of dayData.slots || []) {
// //         const slots = generateSlots(range.startTime, range.endTime);

// //         for (const slot of slots) {
// //           await AppointmentSlot.create({
// //             doctor: doctor._id,
// //             day: dayData.day,
// //             startTime: slot.startTime,
// //             endTime: slot.endTime
// //           });
// //         }
// //       }
// //     }

// //     res.status(201).json({
// //       message: "Doctor added & 30-minute slots generated",
// //       doctor
// //     });
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };
// export const createDoctor = async (req, res) => {
//   try {
//     const { body, files } = req;
//     const doctorImg = files?.doctor_img?.[0]?.filename || null;

//     const doctorDoc = await Doctor.create({
//       ...body,
//       doctor_img: doctorImg,
//     });

//     for (const dayData of body.availability || []) {
//       for (const range of dayData.slots || []) {
//         const slots = generateSlots(range.startTime, range.endTime);
//         for (const slot of slots) {
//           await AppointmentSlot.create({
//             doctor: doctorDoc._id,
//             day: dayData.day,
//             startTime: slot.startTime,
//             endTime: slot.endTime,
//           });
//         }
//       }
//     }

//     res.status(201).json({ message: "Doctor created", doctor: doctorDoc });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const getAllDoctors = async (req, res) => {
//   try {
//     const doctors = await Doctor.find();
//     res.json(doctors);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const getDoctorById = async (req, res) => {
//   try {
//     const doctor = await Doctor.findById(req.params.id);
//     if (!doctor) {
//       return res.status(404).json({ message: "Doctor not found" });
//     }
//     res.json(doctor);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const updateDoctor = async (req, res) => {
//   try {
//     const updatedDoctor = await Doctor.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );

//     res.status(200).json({
//       message: "Doctor updated successfully",
//       updatedDoctor
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const getDoctorAppointments = async (req, res) => {
//   try {
//     const doctor = await Doctor.findOne({ user: req.user._id });
//     if (!doctor) {
//       return res.status(404).json({ message: "Doctor profile not found" });
//     }

//     const appointments = await Appointment.find({ doctor: doctor._id })
//       .populate("patient", "name email phone")
//       .populate("slot")
//       .sort({ date: -1 });

//     res.json(appointments);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const doctorCancelAppointment = async (req, res) => {
//   try {
//     const appointment = await Appointment.findById(req.params.id);
//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     await AppointmentSlot.updateOne(
//       { _id: appointment.slot },
//       { $set: { isBooked: false } }
//     );

//     appointment.status = "cancelled";
//     await appointment.save();

//     res.json({ message: "Appointment cancelled" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const completeAppointment = async (req, res) => {
//   try {
//     const { doctorNotes, medicines } = req.body;

//     const appointment = await Appointment.findById(req.params.id);
//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     appointment.status = "completed";
//     appointment.doctorNotes = doctorNotes;
//     appointment.medicines = medicines;

//     await appointment.save();

//     res.json({
//       message: "Appointment completed",
//       appointment
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // export const myAppointments = async (req, res) => {
// //   try {
// //     // Role check
// //     if (req.user.role !== "doctor") {
// //       return res.status(403).json({ message: "Access denied" });
// //     }

// //     // 🔥 Find doctor by logged-in user id
// //     const doctorDoc = await Doctor.findOne({ user: req.user.id });

// //     if (!doctorDoc) {
// //       return res.status(404).json({ message: "Doctor profile not found" });
// //     }

// //     // 🔥 Fetch only THIS doctor's appointments
// //     const appointments = await Appointment.find({
// //       doctor: doctorDoc._id,
// //     })
// //       .populate("patient", "name email phone")
// //       .populate("slot")
// //       .sort({ date: -1 });

// //     res.status(200).json(appointments);

// //   } catch (err) {
// //     console.error("Doctor appointments error:", err);
// //     res.status(500).json({ message: err.message });
// //   }
// // };

// export const myAppointments = async (req, res) => {
//   try {
//     // safety check
//     if (req.user.role !== "doctor") {
//       return res.status(403).json({ message: "Access denied" });
//     }

//     // find doctor using logged-in user id
//     const doctorDoc = await Doctor.findOne({ user: req.user.id });

//     if (!doctorDoc) {
//       return res.status(404).json({ message: "Doctor profile not found" });
//     }

//     const appointments = await Appointment.find({
//       doctor: doctorDoc._id,
//     })
//       .populate("patient", "name email phone")
//       .populate("slot")
//       .sort({ date: -1 });

//     res.status(200).json(appointments);
//   } catch (err) {
//     console.error("Doctor appointments error:", err);
//     res.status(500).json({ message: err.message });
//   }
// };