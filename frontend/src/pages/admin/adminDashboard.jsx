// // import React, {useEffect, useState} from 'react';
// // import API from '../../service/api';
// // import { getUser, logoutUser } from "../../utils/auth";

// // export default function AdminDashboard(){
// //   const [doctors,setDoctors]=useState([]);
// //   const [stats,setStats]=useState(null);

// //   useEffect(()=>{ API.get('/admin/doctors').then(r=>setDoctors(r.data)).catch(console.error); API.get('/admin/stats').then(r=>setStats(r.data)).catch(console.error); },[]);

// //   return (
// //     <div>
// //       <header><h1>Admin Dashboard</h1><button onClick={logoutUser}>Logout</button></header>
// //       <section>
// //         <h2>Stats</h2>
// //         {stats ? (
// //           <div>
// //             <div>Monthly appointments: {stats.monthly}</div>
// //             <div>Total doctors: {stats.totalDoctors}</div>
// //             <div>Total patients: {stats.totalPatients}</div>
// //             <div>Average appointments per doctor (this month): {stats.avgPerDoctor}</div>
// //           </div>
// //         ) : <p>Loading stats...</p>}
// //       </section>

// //       <section>
// //         <h2>Doctors</h2>
// //         <div>
// //           {doctors.map(d=> (
// //             <div key={d._id} className="doctor-item">
// //               <strong>{d.user.name}</strong> — {d.speciality}
// //               <p>{d.bio}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }

// // import { useEffect, useState } from "react";
// // import API from "../../service/api";
// // import { logoutUser } from "../../utils/auth";
// // import { Link } from "react-router-dom";

// // export default function AdminDashboard() {
// //   const [doctors, setDoctors] = useState([]);

// //   const [form, setForm] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     specialization: "",
// //     experience: "",
// //     fee: "",
// //     hospital: "",
// //     bio: "",
// //   });

// //   useEffect(() => {
// //     fetchDoctors();
// //   }, []);

// //   const fetchDoctors = async () => {
// //     const res = await API.get("/doctors/view");
// //     setDoctors(res.data);
// //   };

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const submitDoctor = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await API.post("/doctors", form);
// //       alert("Doctor added successfully");
// //       setForm({
// //         name: "",
// //         email: "",
// //         phone: "",
// //         specialization: "",
// //         experience: "",
// //         fee: "",
// //         hospital: "",
// //         bio: "",
// //       });
// //       fetchDoctors();
// //     } catch (err) {
// //       alert("Error adding doctor");
// //       console.error(err);
// //     }
// //   };

// //   return (
// //     <div>
// //       <header>
// //         <h1>Admin Dashboard</h1>
// //         <button onClick={logoutUser}>Logout</button>
// //       </header>

// //       {/* Add Doctor */}
// //       <section>
// //         <h2>Add Doctor</h2>
// //         <form onSubmit={submitDoctor}>
// //           <input name="name" placeholder="Name" onChange={handleChange} />
// //           <input name="email" placeholder="Email" onChange={handleChange} />
// //           <input name="phone" placeholder="Phone" onChange={handleChange} />
// //           <input name="specialization" placeholder="Specialization" onChange={handleChange} />
// //           <input name="experience" placeholder="Experience (years)" onChange={handleChange} />
// //           <input name="fee" placeholder="Consultation Fee" onChange={handleChange} />
// //           <input name="hospital" placeholder="Hospital Name" onChange={handleChange} />
// //           <textarea name="bio" placeholder="Doctor Bio" onChange={handleChange} />

// //           <button type="submit">Add Doctor</button>
// //         </form>
// //       </section>

// //       {/* Doctor List */}
// //       <section>
// //         <h2>Doctors</h2>
// //         {doctors.map((d) => (
// //           <div
// //             key={d._id}
// //             style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}
// //           >
// //             <strong>{d.name}</strong> – {d.specialization}
// //             <p>Email: {d.email}</p>
// //             <p>Phone: {d.phone}</p>
// //             <p>Hospital: {d.hospital}</p>

// //             <Link to={`/admin/generate-slots/${d._id}`}>
// //               <button>Generate Slots</button>
// //             </Link>
// //           </div>
// //         ))}
// //       </section>
// //     </div>
// //   );
// // }


// // import { useEffect, useState } from "react";
// // import API from "../../service/api";
// // import { logoutUser } from "../../utils/auth";
// // import { Link } from "react-router-dom";

// // export default function AdminDashboard() {
// //   const [doctors, setDoctors] = useState([]);

// //   const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// //   const [form, setForm] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     specialization: "",
// //     experience: "",
// //     fee: "",
// //     hospital: "",
// //     bio: "",
// //     rating: "",
// //     availability: [],
// //   });

// //   useEffect(() => {
// //     fetchDoctors();
// //   }, []);

// //   const fetchDoctors = async () => {
// //     const res = await API.get("/doctors/view");
// //     setDoctors(res.data);
// //   };

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };


// //   const toggleDay = (day) => {
// //     const exists = form.availability.find(a => a.day === day);

// //     if (exists) {
// //       setForm({
// //         ...form,
// //         availability: form.availability.filter(a => a.day !== day),
// //       });
// //     } else {
// //       setForm({
// //         ...form,
// //         availability: [
// //           ...form.availability,
// //           { day, startTime: "", endTime: "" }
// //         ],
// //       });
// //     }
// //   };

// //   const updateTime = (day, field, value) => {
// //     setForm({
// //       ...form,
// //       availability: form.availability.map(a =>
// //         a.day === day ? { ...a, [field]: value } : a
// //       ),
// //     });
// //   };


// //   const submitDoctor = async (e) => {
// //     e.preventDefault();

// //     try {
// //       await API.post("/doctors", {
// //         ...form,
// //         rating: Number(form.rating),
// //       });

// //       alert("Doctor added successfully");

// //       setForm({
// //         name: "",
// //         email: "",
// //         phone: "",
// //         specialization: "",
// //         experience: "",
// //         fee: "",
// //         hospital: "",
// //         bio: "",
// //         rating: "",
// //         availability: [],
// //       });

// //       fetchDoctors();
// //     } catch (err) {
// //       alert("Error adding doctor");
// //       console.error(err);
// //     }
// //   };

// //   return (
// //     <div>
// //       <header>
// //         <h1>Admin Dashboard</h1>
// //         <button onClick={logoutUser}>Logout</button>
// //       </header>

// //       <section>
// //         <h2>Add Doctor</h2>

// //         <form onSubmit={submitDoctor}>
// //           <input name="name" placeholder="Name" onChange={handleChange} />
// //           <input name="email" placeholder="Email" onChange={handleChange} />
// //           <input name="phone" placeholder="Phone" onChange={handleChange} />
// //           <input name="specialization" placeholder="Specialization" onChange={handleChange} />
// //           <input name="experience" placeholder="Experience (years)" onChange={handleChange} />
// //           <input name="fee" placeholder="Consultation Fee" onChange={handleChange} />
// //           <input name="hospital" placeholder="Hospital Name" onChange={handleChange} />

// //           <textarea name="bio" placeholder="Doctor Bio" onChange={handleChange} />

// //           <input
// //             type="number"
// //             step="0.1"
// //             name="rating"
// //             placeholder="Rating (eg 4.9)"
// //             value={form.rating}
// //             onChange={handleChange}
// //           />

// //           <h3>Availability</h3>

// //           {days.map(day => {
// //             const selected = form.availability.find(a => a.day === day);

// //             return (
// //               <div key={day} style={{ marginBottom: 10 }}>
// //                 <label>
// //                   <input
// //                     type="checkbox"
// //                     checked={!!selected}
// //                     onChange={() => toggleDay(day)}
// //                   />
// //                   {day}
// //                 </label>

// //                 {selected && (
// //                   <>
// //                     <input
// //                       type="time"
// //                       value={selected.startTime}
// //                       onChange={(e) =>
// //                         updateTime(day, "startTime", e.target.value)
// //                       }
// //                     />
// //                     <input
// //                       type="time"
// //                       value={selected.endTime}
// //                       onChange={(e) =>
// //                         updateTime(day, "endTime", e.target.value)
// //                       }
// //                     />
// //                   </>
// //                 )}
// //               </div>
// //             );
// //           })}

// //           <button type="submit">Add Doctor</button>
// //         </form>
// //       </section>

// //       <section>
// //         <h2>Doctors</h2>

// //         {doctors.map(d => (
// //           <div
// //             key={d._id}
// //             style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}
// //           >
// //             <strong>{d.name}</strong> – {d.specialization}
// //             <p>Rating: {d.rating}</p>
// //             <p>Hospital: {d.hospital}</p>

// //             <Link to={`/admin/generate-slots/${d._id}`}>
// //               <button>Generate Slots</button>
// //             </Link>
// //           </div>
// //         ))}
// //       </section>
// //     </div>
// //   );
// // }


// // import { useEffect, useState } from "react";
// // import API from "../../service/api";
// // import { isAdmin, logoutUser } from "../../utils/auth";
// // import { useNavigate } from "react-router-dom";

// // export default function AdminDashboard() {
// //   const [doctors, setDoctors] = useState([]);
// //   const navigate = useNavigate();

// //   const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// //   const [form, setForm] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     password: "",
// //     specialization: "",
// //     experience: "",
// //     fee: "",
// //     hospital: "",
// //     rating: "",
// //     availability: [],
// //   });
// //   useEffect(() => {
// //     if (!isAdmin()) {
// //       navigate("/login");
// //     }
// //   }, []);
// //   useEffect(() => {
// //     fetchDoctors();
// //   }, []);

// //   const fetchDoctors = async () => {
// //     const res = await API.get("/doctors/view");
// //     setDoctors(res.data);
// //   };

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const toggleDay = (day) => {
// //     const exists = form.availability.find(d => d.day === day);

// //     if (exists) {
// //       setForm({
// //         ...form,
// //         availability: form.availability.filter(d => d.day !== day),
// //       });
// //     } else {
// //       setForm({
// //         ...form,
// //         availability: [
// //           ...form.availability,
// //           {
// //             day,
// //             slots: [{ startTime: "", endTime: "" }],
// //           },
// //         ],
// //       });
// //     }
// //   };

// //   const addSlot = (day) => {
// //     setForm({
// //       ...form,
// //       availability: form.availability.map(d =>
// //         d.day === day
// //           ? { ...d, slots: [...d.slots, { startTime: "", endTime: "" }] }
// //           : d
// //       ),
// //     });
// //   };

// //   const removeSlot = (day, index) => {
// //     setForm({
// //       ...form,
// //       availability: form.availability.map(d =>
// //         d.day === day
// //           ? { ...d, slots: d.slots.filter((_, i) => i !== index) }
// //           : d
// //       ),
// //     });
// //   };

// //   const updateSlotTime = (day, index, field, value) => {
// //     setForm({
// //       ...form,
// //       availability: form.availability.map(d =>
// //         d.day === day
// //           ? {
// //             ...d,
// //             slots: d.slots.map((s, i) =>
// //               i === index ? { ...s, [field]: value } : s
// //             ),
// //           }
// //           : d
// //       ),
// //     });
// //   };
// //   const generateSlotsForDoctor = async (doctor) => {
// //     try {
// //       if (!doctor.availability || doctor.availability.length === 0) {
// //         alert("No availability set for this doctor");
// //         return;
// //       }

// //       for (const dayObj of doctor.availability) {
// //         for (const slot of dayObj.slots) {
// //           await API.post("/slots/create", {
// //             doctor: doctor._id,
// //             day: dayObj.day,
// //             startTime: slot.startTime,
// //             endTime: slot.endTime,
// //           });
// //         }
// //       }

// //       alert("Slots generated successfully");
// //     } catch (err) {
// //       console.error(err);
// //       alert(err.response?.data?.message || "Error generating slots");
// //     }
// //   };

// //   const submitDoctor = async (e) => {
// //     e.preventDefault();

// //     try {
// //       await API.post("/admin/add-doctor", {
// //         ...form,
// //         rating: Number(form.rating),
// //       });

// //       alert("Doctor added successfully");
// //       fetchDoctors();
// //     } catch (err) {
// //       console.error(err.response?.data);
// //       alert(err.response?.data?.message || "Unauthorized");
// //     }
// //   };
// // const createDoctorLogin = async (doctor) => {
// //   try {
// //     const res = await API.post("/admin/add-doctor", {
// //       doctorId: doctor._id,
// //       email: doctor.email
// //     });

// //     alert(`
// // Doctor Login Created Successfully

// // Email: ${res.data.credentials.email}
// // Password: ${res.data.credentials.password}
// // `);
// //   } catch (err) {
// //     alert(err.response?.data?.msg || "Failed to create doctor login");
// //   }
// // };



// //   return (
// //     <div>
// //       <header>
// //         <h1>Admin Dashboard</h1>
// //         <button onClick={logoutUser}>Logout</button>
// //       </header>

// //       <section>
// //         <h2>Add Doctor</h2>

// //         <form onSubmit={submitDoctor}>
// //           <input name="name" placeholder="Name" onChange={handleChange} />
// //           <input name="email" placeholder="Email" onChange={handleChange} />
// //           <input name="phone" placeholder="Phone" onChange={handleChange} />
// //           <input name="password" placeholder="Password" onChange={handleChange} />
// //           <input name="specialization" placeholder="Specialization" onChange={handleChange} />
// //           <input name="experience" placeholder="Experience (years)" onChange={handleChange} />
// //           <input name="fee" placeholder="Consultation Fee" onChange={handleChange} />
// //           <input name="hospital" placeholder="Hospital Name" onChange={handleChange} />
// //           <input
// //             type="number"
// //             step="0.1"
// //             name="rating"
// //             placeholder="Rating (eg 4.9)"
// //             value={form.rating}
// //             onChange={handleChange}
// //           />

// //           <h3>Availability</h3>

// //           {days.map(day => {
// //             const selected = form.availability.find(d => d.day === day);

// //             return (
// //               <div key={day} style={{ marginBottom: 15 }}>
// //                 <label>
// //                   <input
// //                     type="checkbox"
// //                     checked={!!selected}
// //                     onChange={() => toggleDay(day)}
// //                   />
// //                   {day}
// //                 </label>

// //                 {selected && (
// //                   <div style={{ marginLeft: 20 }}>
// //                     {selected.slots.map((slot, index) => (
// //                       <div key={index} style={{ marginBottom: 5 }}>
// //                         <input
// //                           type="time"
// //                           value={slot.startTime}
// //                           onChange={(e) =>
// //                             updateSlotTime(day, index, "startTime", e.target.value)
// //                           }
// //                         />
// //                         <input
// //                           type="time"
// //                           value={slot.endTime}
// //                           onChange={(e) =>
// //                             updateSlotTime(day, index, "endTime", e.target.value)
// //                           }
// //                         />
// //                         <button type="button" onClick={() => removeSlot(day, index)}>
// //                           delete
// //                         </button>
// //                       </div>
// //                     ))}

// //                     <button type="button" onClick={() => addSlot(day)}>
// //                       + Add Time Slot
// //                     </button>
// //                   </div>
// //                 )}
// //               </div>
// //             );
// //           })}

// //           <button type="submit">Add Doctor</button>
// //         </form>
// //       </section>

// //       <section>
// //         <h2>Doctors</h2>

// //         {doctors.map(d => (
// //           <div
// //             key={d._id}
// //             style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}
// //           >
// //             <strong>{d.name}</strong> – {d.specialization}
// //             <p>Rating: {d.rating}</p>
// //             <p>Hospital: {d.hospital}</p>
// //             <button onClick={() => generateSlotsForDoctor(d)}>
// //               Generate Slots
// //             </button>
// //             <button onClick={() => createDoctorLogin(d)}>
// //               Create Doctor Login
// //             </button>

// //           </div>
// //         ))}
// //       </section>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../service/api";
// import { isAdmin, logoutUser } from "../../utils/auth";

// export default function AdminDashboard() {
//   const navigate = useNavigate();

//   const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

//   const [doctors, setDoctors] = useState([]);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     specialization: "",
//     experience: "",
//     fee: "",
//     hospital: "",
//     rating: "",
//     availability: []
//   });

//   useEffect(() => {
//     if (!isAdmin()) {
//       navigate("/login");
//     }
//   }, []);

//   useEffect(() => {
//     fetchDoctors();
//   }, []);


//   const fetchDoctors = async () => {
//     const res = await API.get("/doctor/view");
//     setDoctors(res.data);
//   };

//   const submitDoctor = async (e) => {
//     e.preventDefault();
//     try {
//       await API.post("/admin/add", {
//         ...form,
//         rating: Number(form.rating)
//       });

//       alert("Doctor profile added");
//       setForm({
//         name: "",
//         email: "",
//         phone: "",
//         specialization: "",
//         experience: "",
//         fee: "",
//         hospital: "",
//         rating: "",
//         availability: []
//       });
//       fetchDoctors();
//     } catch (err) {
//       alert(err.response?.data?.msg || "Error");
//     }
//   };

//   //   const createDoctorLogin = async (doctor) => {
//   //     try {
//   //       const res = await API.post("/admin/add-doctor", {
//   //         doctorId: doctor._id,
//   //         email: doctor.email
//   //       });

//   //       alert(`
//   // Doctor Login Created

//   // Email: ${res.data.credentials.email}
//   // Password: ${res.data.credentials.password}
//   // `);
//   //     } catch (err) {
//   //       alert(err.response?.data?.msg || "Login already exists");
//   //     }
//   //   };  

//   const createDoctorLogin = async (doctor) => {
//     const password = prompt("Enter password for doctor login");

//     if (!password) return alert("Password required");

//     try {
//       await API.post("/admin/add-doctor", {
//         doctorId: doctor._id,
//         email: doctor.email,
//         password
//       });

//       alert("Doctor login created successfully");
//     } catch (err) {
//       alert(err.response?.data?.msg || "Error");
//     }
//   };

//   const generateSlotsForDoctor = async (doctor) => {
//     try {
//       for (const dayObj of doctor.availability) {

//         await API.post("/slots/create", {
//           doctor: doctor._id,
//           day: dayObj.day,
//           ranges: dayObj.slots
//         });

//       }

//       alert("Slots generated successfully");

//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Slot generation failed");
//     }
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const toggleDay = (day) => {
//     const exists = form.availability.find(d => d.day === day);

//     if (exists) {
//       setForm({
//         ...form,
//         availability: form.availability.filter(d => d.day !== day)
//       });
//     } else {
//       setForm({
//         ...form,
//         availability: [...form.availability, {
//           day,
//           slots: [{ startTime: "", endTime: "" }]
//         }]
//       });
//     }
//   };

//   const updateSlot = (day, index, field, value) => {
//     setForm({
//       ...form,
//       availability: form.availability.map(d =>
//         d.day === day
//           ? {
//             ...d,
//             slots: d.slots.map((s, i) =>
//               i === index ? { ...s, [field]: value } : s
//             )
//           }
//           : d
//       )
//     });
//   };

//   const addSlot = (day) => {
//     setForm({
//       ...form,
//       availability: form.availability.map(d =>
//         d.day === day
//           ? { ...d, slots: [...d.slots, { startTime: "", endTime: "" }] }
//           : d
//       )
//     });
//   };
//   const [appointments, setAppointments] = useState([]);

// // const fetchAllAppointments = async () => {
// //   const res = await API.get("/appointment/view");
// //   setAppointments(res.data);
// // };
// const fetchAllAppointments = async () => {
//   try {
//     const res = await API.get("/appointment/view");

//     console.log("Appointment API Response:", res.data);

//     if (Array.isArray(res.data)) {
//       setAppointments(res.data);
//     } else if (Array.isArray(res.data.appointments)) {
//       setAppointments(res.data.appointments);
//     } else {
//       setAppointments([]);
//     }

//   } catch (err) {
//     console.error(err);
//     setAppointments([]);
//   }
// };


//   useEffect(() => {
//     if (!isAdmin()) navigate("/login");
//     fetchDoctors();
//     fetchAllAppointments();
//   }, []);
//   // ======================
//   // JSX
//   // ======================

//   return (
//     <div style={{ padding: 20 }}>
//       <header>
//         <h2>Admin Dashboard</h2>
//         <button onClick={logoutUser}>Logout</button>
//       </header>

//       <hr />

//       {/* ADD DOCTOR */}
//       <h3>Add Doctor</h3>

//       <form onSubmit={submitDoctor}>
//         <input name="name" placeholder="Name" onChange={handleChange} required />
//         <input name="email" placeholder="Email" onChange={handleChange} required />
//         <input name="phone" placeholder="Phone" onChange={handleChange} />
//         <input name="specialization" placeholder="Specialization" onChange={handleChange} />
//         <input name="experience" placeholder="Experience" onChange={handleChange} />
//         <input name="fee" placeholder="Fee" onChange={handleChange} />
//         <input name="hospital" placeholder="Hospital" onChange={handleChange} />
//         <input name="rating" placeholder="Rating" onChange={handleChange} />

//         <h4>Availability</h4>

//         {days.map(day => {
//           const selected = form.availability.find(d => d.day === day);

//           return (
//             <div key={day}>
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={!!selected}
//                   onChange={() => toggleDay(day)}
//                 />
//                 {day}
//               </label>

//               {selected && selected.slots.map((slot, i) => (
//                 <div key={i}>
//                   <input
//                     type="time"
//                     value={slot.startTime}
//                     onChange={e => updateSlot(day, i, "startTime", e.target.value)}
//                   />
//                   <input
//                     type="time"
//                     value={slot.endTime}
//                     onChange={e => updateSlot(day, i, "endTime", e.target.value)}
//                   />
//                 </div>
//               ))}

//               {selected && (
//                 <button type="button" onClick={() => addSlot(day)}>
//                   + Add Slot
//                 </button>
//               )}
//             </div>
//           );
//         })}

//         <button type="submit">Add Doctor</button>
//       </form>

//       <hr />

//       {/* DOCTOR LIST */}
//       <h3>Doctors</h3>

//       {doctors.map(d => (
//         <div key={d._id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
//           <strong>{d.name}</strong> — {d.specialization}
//           <p>Hospital: {d.hospital}</p>
//           <p>Rating: {d.rating}</p>

//           <button onClick={() => generateSlotsForDoctor(d)}>
//             Generate Slots
//           </button>

//           <button onClick={() => createDoctorLogin(d)}>
//             Create Doctor Login
//           </button>
//         </div>
//       ))}

//       <div>
//         {appointments.map(a => (
//           <div key={a._id}>
//             <p>Date: {new Date(a.date).toLocaleDateString()}</p>
//             <p>Doctor: {a.doctor?.name}</p>
//             <p>Patient: {a.patient?.name}</p>
//           </div>
//         ))}

//       </div>
//     </div>

//   );
// }

import { useEffect, useState } from "react";
import API from "../../service/api";
import { isAdmin, logoutUser } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    fee: "",
    hospital: "",
    rating: "",
    availability: [],
  });
  useEffect(() => {
    if (!isAdmin()) {
      navigate("/login");
    }
  }, []);
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    const res = await API.get("/doctor/view");
    setDoctors(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleDay = (day) => {
    const exists = form.availability.find(d => d.day === day);

    if (exists) {
      setForm({
        ...form,
        availability: form.availability.filter(d => d.day !== day),
      });
    } else {
      setForm({
        ...form,
        availability: [
          ...form.availability,
          {
            day,
            slots: [{ startTime: "", endTime: "" }],
          },
        ],
      });
    }
  };

  const addSlot = (day) => {
    setForm({
      ...form,
      availability: form.availability.map(d =>
        d.day === day
          ? { ...d, slots: [...d.slots, { startTime: "", endTime: "" }] }
          : d
      ),
    });
  };

  const removeSlot = (day, index) => {
    setForm({
      ...form,
      availability: form.availability.map(d =>
        d.day === day
          ? { ...d, slots: d.slots.filter((_, i) => i !== index) }
          : d
      ),
    });
  };

  const updateSlotTime = (day, index, field, value) => {
    setForm({
      ...form,
      availability: form.availability.map(d =>
        d.day === day
          ? {
            ...d,
            slots: d.slots.map((s, i) =>
              i === index ? { ...s, [field]: value } : s
            ),
          }
          : d
      ),
    });
  };
  // const generateSlotsForDoctor = async (doctor) => {
  //   try {
  //     if (!doctor.availability || doctor.availability.length === 0) {
  //       alert("No availability set for this doctor");
  //       return;
  //     }

  //     for (const dayObj of doctor.availability) {
  //       for (const slot of dayObj.slots) {
  //         await API.post("/slots/create", {
  //           doctor: doctor._id,
  //           day: dayObj.day,  
  //           startTime: slot.startTime,
  //           endTime: slot.endTime,
  //         });
  //       }
  //     }

  //     alert("Slots generated successfully");
  //   } catch (err) {
  //     console.error(err);
  //     alert(err.response?.data?.message || "Error generating slots");
  //   }
  // };
  // function getNextDateFromDay(dayName) {
  //   const daysMap = {
  //     Sun: 0, Mon: 1, Tue: 2, Wed: 3,
  //     Thu: 4, Fri: 5, Sat: 6
  //   };

  //   const today = new Date();
  //   const todayDay = today.getDay();
  //   const targetDay = daysMap[dayName];

  //   let diff = targetDay - todayDay;
  //   if (diff < 0) diff += 7;

  //   const result = new Date();
  //   result.setDate(today.getDate() + diff);
  //   result.setHours(0, 0, 0, 0);

  //   return result;
  // }

  // // 🔥 GENERATE SLOTS
  // const generateSlotsForDoctor = async (doctor) => {
  //   try {
  //     for (const dayObj of doctor.availability) {
  //       const slotDate = getNextDateFromDay(dayObj.day);

  //       for (const slot of dayObj.slots) {
  //         await API.post("/slots/create", {
  //           doctor: doctor._id,
  //           date: slotDate.toISOString(), // ✅ MUST
  //           startTime: slot.startTime,
  //           endTime: slot.endTime,
  //         });
  //       }
  //     }

  //     alert("Slots generated successfully");
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  const generateSlotsForDoctor = async (doctor) => {
    try {
      const today = new Date();

      for (let i = 0; i < 365; i++) {
        const currentDate = new Date();
        currentDate.setDate(today.getDate() + i);
        currentDate.setHours(0, 0, 0, 0);

        const dayName = currentDate.toLocaleDateString("en-US", {
          weekday: "short",
        });

        // ✅ Check if doctor available that day
        const availability = doctor.availability.find(
          (a) => a.day === dayName
        );

        if (!availability) continue;

        // ✅ Create slots for that date
        for (const slot of availability.slots) {
          await API.post("/slots/create", {
            doctor: doctor._id,
            day: dayName,
            date: currentDate.toISOString(), // ✅ date-wise
            startTime: slot.startTime,
            endTime: slot.endTime,
          });
        }
      }

      alert("1 Year slots generated successfully 🚀");
    } catch (err) {
      console.error(err);
    }
  };
  // const submitDoctor = async (e) => {
  //   e.preventDefault();

  //   try {
  //     await API.post("/doctor/", {
  //       ...form,
  //       rating: Number(form.rating),
  //     });

  //     alert("Doctor added successfully");

  //     setForm({
  //       name: "",
  //       email: "",
  //       phone: "",
  //       specialization: "",
  //       experience: "",
  //       fee: "",
  //       hospital: "",
  //       rating: "",
  //       availability: [],
  //     });

  //     fetchDoctors();
  //   } catch (err) {
  //     alert("Error adding doctor");
  //     console.error(err);
  //   }
  // };
  const submitDoctor = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // append fields
      Object.keys(form).forEach((key) => {
        if (key === "availability") {
          formData.append("availability", JSON.stringify(form.availability));
        } else {
          formData.append(key, form[key]);
        }
      });

      const user = JSON.parse(localStorage.getItem("user"));

      formData.append("user", user._id); 

      await API.post("/doctor/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Doctor added successfully");

    } catch (err) {
      console.error(err);
      alert("Error adding doctor");
    }
  };
  return (
    <div>
      <header>
        <h1>Admin Dashboard</h1>
        <button onClick={logoutUser}>Logout</button>
      </header>

      <section>
        <h2>Add Doctor</h2>

        <form onSubmit={submitDoctor}>
          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="phone" placeholder="Phone" onChange={handleChange} />
          <input name="specialization" placeholder="Specialization" onChange={handleChange} />
          <input name="experience" placeholder="Experience (years)" onChange={handleChange} />
          <input name="fee" placeholder="Consultation Fee" onChange={handleChange} />
          <input name="hospital" placeholder="Hospital Name" onChange={handleChange} />
          <input
            type="number"
            step="0.1"
            name="rating"
            placeholder="Rating (eg 4.9)"
            value={form.rating}
            onChange={handleChange}
          />

          <h3>Availability</h3>

          {days.map(day => {
            const selected = form.availability.find(d => d.day === day);

            return (
              <div key={day} style={{ marginBottom: 15 }}>
                <label>
                  <input
                    type="checkbox"
                    checked={!!selected}
                    onChange={() => toggleDay(day)}
                  />
                  {day}
                </label>

                {selected && (
                  <div style={{ marginLeft: 20 }}>
                    {selected.slots.map((slot, index) => (
                      <div key={index} style={{ marginBottom: 5 }}>
                        <input
                          type="time"
                          value={slot.startTime}
                          onChange={(e) =>
                            updateSlotTime(day, index, "startTime", e.target.value)
                          }
                        />
                        <input
                          type="time"
                          value={slot.endTime}
                          onChange={(e) =>
                            updateSlotTime(day, index, "endTime", e.target.value)
                          }
                        />
                        <button type="button" onClick={() => removeSlot(day, index)}>
                          delete
                        </button>
                      </div>
                    ))}

                    <button type="button" onClick={() => addSlot(day)}>
                      + Add Time Slot
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          <button type="submit">Add Doctor</button>
        </form>
      </section>

      <section>
        <h2>Doctors</h2>

        {doctors.map(d => (
          <div
            key={d._id}
            style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}
          >
            <strong>{d.name}</strong> – {d.specialization}
            <p>Rating: {d.rating}</p>
            <p>Hospital: {d.hospital}</p>
            <button onClick={() => generateSlotsForDoctor(d)}>
              Generate Slots
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}