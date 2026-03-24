// function generateSlots(startTime, endTime, interval = 30) {
//   const slots = [];

//   let [sh, sm] = startTime.split(":").map(Number);
//   let [eh, em] = endTime.split(":").map(Number);

//   let start = sh * 60 + sm;
//   let end = eh * 60 + em;

//   while (start + interval <= end) {
//     const sH = String(Math.floor(start / 60)).padStart(2, "0");
//     const sM = String(start % 60).padStart(2, "0");

//     const eH = String(Math.floor((start + interval) / 60)).padStart(2, "0");
//     const eM = String((start + interval) % 60).padStart(2, "0");

//     slots.push({
//       startTime: `${sH}:${sM}`,
//       endTime: `${eH}:${eM}`,
//     });

//     start += interval;
//   }

//   return slots;
// }

// module.exports = generateSlots;

// function generateSlots(startTime, endTime, interval = 30) {
//   const slots = [];

//   const [sh, sm] = startTime.split(":").map(Number);
//   const [eh, em] = endTime.split(":").map(Number);

//   let start = sh * 60 + sm;
//   let end   = eh * 60 + em;

//   if (end <= start) {
//     console.warn(`⚠️ Invalid range: ${startTime} -> ${endTime} (end must be after start)`);
//     return [];
//   }

//   while (start + interval <= end) {
//     const sH = String(Math.floor(start / 60)).padStart(2, "0");
//     const sM = String(start % 60).padStart(2, "0");
//     const eH = String(Math.floor((start + interval) / 60)).padStart(2, "0");
//     const eM = String((start + interval) % 60).padStart(2, "0");

//     slots.push({
//       startTime: `${sH}:${sM}`,
//       endTime:   `${eH}:${eM}`
//     });

//     start += interval;
//   }

//   return slots;
// }

// module.exports = generateSlots;



const generateSlots = (startTime, endTime) => {
  const slots = [];

  let [startHour, startMin] = startTime.split(":").map(Number);
  let [endHour, endMin] = endTime.split(":").map(Number);

  let current = new Date();
  current.setHours(startHour, startMin, 0);

  let end = new Date();
  end.setHours(endHour, endMin, 0);

  while (current < end) {
    let next = new Date(current);
    next.setMinutes(current.getMinutes() + 30);

    slots.push({
      startTime: current.toTimeString().slice(0, 5),
      endTime: next.toTimeString().slice(0, 5),
    });

    current = next;
  }

  return slots;
};

module.exports = generateSlots;