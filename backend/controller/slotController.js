const AppointmentSlot = require("../model/slot");
const generateSlots = require("../utils/slotgenerate");

// ✅ CREATE SLOTS (DATE-WISE)
exports.createSlots = async (req, res) => {
  try {
    const { doctor,day, date, startTime, endTime } = req.body;

    if (!doctor || !day || !date || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields required" });
    }

    // ✅ Normalize date
    const parsedDate = new Date(date);
    parsedDate.setHours(0, 0, 0, 0);

    if (isNaN(parsedDate)) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    // ✅ Prevent duplicate slots for same date
    const exists = await AppointmentSlot.findOne({
      doctor,
      day,
      date: parsedDate,
      startTime,
    });

    if (exists) {
      return res.status(400).json({ message: "Slot already exists" });
    }

    const slots = generateSlots(startTime, endTime);

    const slotDocs = slots.map((slot) => ({
      doctor,
      day,
      date: parsedDate,
      startTime: slot.startTime,
      endTime: slot.endTime,
      isBooked: false,
    }));

    await AppointmentSlot.insertMany(slotDocs);

    res.json({ message: "Slots created successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET SLOTS BY DATE
exports.getSlotsByDoctor = async (req, res) => {
  try {
    const { doctor, date } = req.query;

    if (!doctor || !date) {
      return res.status(400).json({
        message: "doctor and date are required",
      });
    }

    const selectedDate = new Date(date);

    const start = new Date(selectedDate);
    start.setHours(0, 0, 0, 0);

    const end = new Date(selectedDate);
    end.setHours(23, 59, 59, 999);

    const slots = await AppointmentSlot.find({
      doctor,
      date: {
        $gte: start,
        $lte: end,
      },
    });

    console.log("Slots found:", slots);

    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};










// const AppointmentSlot = require("../model/slot");
// const generateSlots = require("../utils/slotgenerate");

// exports.getSlotsByDoctor = async (req, res) => {
//   try {
//     const { doctor, day } = req.query;

//     console.log("QUERY:", req.query); 

//     if (!doctor || !day) {
//       return res.status(400).json({
//         message: "doctor and day are required",
//       });
//     }

//     const slots = await AppointmentSlot.find({
//       doctor,
//       day,
//     });

//     res.status(200).json(slots);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
// // exports.createSlots = async (req, res) => {
// //   try {
// //     const { doctor, day, ranges } = req.body;

// //     console.log("REQUEST BODY:", req.body);

// //     if (!doctor || !day || !ranges?.length) {
// //       return res.status(400).json({ message: "All fields required" });
// //     }

// //     const exists = await AppointmentSlot.findOne({ doctor, day });
// //     if (exists) {
// //       return res.status(400).json({ message: "Slots already created for this day" });
// //     }

// //     let allSlots = [];

// //     for (const range of ranges) {
// //       console.log("Generating for:", range);

// //       const generated = slotgenerate(
// //         range.startTime,
// //         range.endTime,
// //         30
// //       );

// //       allSlots.push(
// //         ...generated.map(slot => ({
// //           doctor,
// //           day,
// //           date: new Date(),
// //           startTime: slot.startTime,
// //           endTime: slot.endTime
// //         }))
// //       );
// //     }

// //     await AppointmentSlot.insertMany(allSlots);

// //     res.json({
// //       message: "Slots created successfully",
// //       total: allSlots.length
// //     });

// //   } catch (err) {
// //     console.error("CREATE SLOT ERROR:", err);
// //     res.status(500).json({ message: err.message });
// //   }
// // };


// exports.createSlots = async (req, res) => {
//   try {
//     const { doctor, day, ranges } = req.body;

//     if (!doctor || !day || !Array.isArray(ranges) || ranges.length === 0) {
//       return res.status(400).json({ message: "All fields required" });
//     }

//     // FIXED HERE ✅
//     await AppointmentSlot.deleteMany({ doctor, day });

//     let allSlots = [];

//     for (const range of ranges) {
//       const generatedSlots = generateSlots(
//         range.startTime,
//         range.endTime,
//         30
//       );

//       const slotsWithData = generatedSlots.map((slot) => ({
//         doctor,
//         day,
//         date: new Date(),
//         startTime: slot.startTime,
//         endTime: slot.endTime,
//       }));

//       allSlots.push(...slotsWithData);
//     }

//     // FIXED HERE ✅
//     await AppointmentSlot.insertMany(allSlots);

//     res.json({
//       message: "Slots generated successfully",
//       total: allSlots.length,
//       data: allSlots,
//     });

//   } catch (error) {
//     console.error("ERROR:", error); // 🔥 add this
//     res.status(500).json({ message: error.message });
//   }
// };

// const regenerateSlots = async (doctorId, availability) => {
//   console.log("availability received:", JSON.stringify(availability, null, 2));

//   await AppointmentSlot.deleteMany({ doctor: doctorId, isBooked: false });

//   const newSlots = [];

//   for (const dayData of availability || []) {
//     console.log("Processing day:", dayData.day, "slots:", dayData.slots);

//     // ✅ slots is the array of TIME RANGES (startTime/endTime pairs)
//     for (const range of dayData.slots || []) {
//       console.log("Generating for range:", range.startTime, "->", range.endTime);

//       const generated = generateSlots(range.startTime, range.endTime, 30);
//       console.log("Generated count:", generated.length);

//       for (const slot of generated) {
//         newSlots.push({
//           doctor:    doctorId,
//           day:       dayData.day,
//           date:      null,
//           startTime: slot.startTime,
//           endTime:   slot.endTime,
//           isBooked:  false
//         });
//       }
//     }
//   }

//   console.log("Total new slots to insert:", newSlots.length);

//   if (newSlots.length > 0) {
//     await AppointmentSlot.insertMany(newSlots);
//   }

//   return newSlots.length;
// };