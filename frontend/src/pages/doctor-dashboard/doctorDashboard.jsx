// import React, { useEffect, useState } from "react";
// import API from "../../service/api";
// import { logoutUser, getUser } from "../../utils/auth";

// export default function DoctorDashboard() {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 🔹 Fetch doctor appointments
//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const fetchAppointments = async () => {
//     try {
//       const res = await API.get("/appointments/doctor/my-appointments");
//       setAppointments(res.data);
//     } catch (err) {
//       console.error("Fetch error", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔹 Actions
//   const approveAppointment = async (id) => {
//     await API.post(`/appointments/doctor/approve/${id}`);
//     setAppointments(prev =>
//       prev.map(a => a._id === id ? { ...a, status: "approved" } : a)
//     );
//   };

//   const cancelAppointment = async (id) => {
//     await API.post(`/appointments/doctor/cancel/${id}`);
//     setAppointments(prev =>
//       prev.map(a => a._id === id ? { ...a, status: "cancelled" } : a)
//     );
//   };

//   const completeAppointment = async (id) => {
//     const doctorNotes = prompt("Doctor notes:");
//     if (!doctorNotes) return;

//     await API.post(`/appointments/doctor/complete/${id}`, {
//       doctorNotes,
//       medicines: []
//     });

//     setAppointments(prev =>
//       prev.map(a =>
//         a._id === id ? { ...a, status: "completed", doctorNotes } : a
//       )
//     );
//   };

//   return (
//     <div className="doctor-dashboard">
//       <header className="dash-header">
//         <h1>Doctor Dashboard</h1>
//         <button onClick={logoutUser}>Logout</button>
//       </header>

//       <section>
//         <h2>My Appointments</h2>

//         {loading && <p>Loading...</p>}
//         {!loading && appointments.length === 0 && <p>No appointments</p>}

//         {appointments.map(app => (
//           <div key={app._id} className="appointment-card">
//             <p>
//               <strong>Date:</strong>{" "}
//               {new Date(app.date).toDateString()} <br />
//               <strong>Time:</strong> {app.time}
//             </p>

//             <p>
//               <strong>Patient:</strong> {app.patient?.name} <br />
//               <strong>Phone:</strong> {app.patient?.phone}
//             </p>

//             <p><strong>Status:</strong> {app.status}</p>

//             {/* 🔘 ACTION BUTTONS */}
//             {app.status === "booked" && (
//               <div className="actions">
//                 <button onClick={() => approveAppointment(app._id)}>
//                   Approve
//                 </button>
//                 <button onClick={() => cancelAppointment(app._id)}>
//                   Cancel
//                 </button>
//               </div>
//             )}

//             {app.status === "approved" && (
//               <button onClick={() => completeAppointment(app._id)}>
//                 Mark as Completed
//               </button>
//             )}

//             {app.status === "completed" && (
//               <p className="completed-text">✔ Completed</p>
//             )}
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../service/api";

export default function DoctorDashboard() {
  const [apps, setApps] = useState([]);
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    // load doctor profile
    const doctorData = JSON.parse(localStorage.getItem("doctorData"));
    setDoctor(doctorData);

    API.get("/doctor/appointments")
      .then((res) => {
        setApps(res.data);
      })
      .catch((err) => {
        console.error("Failed to load appointments", err);
      });
  }, []);

  return (
    <div>
      <h2>Doctor Dashboard</h2>

      {doctor && (
        <div>
          <h3>Welcome Dr. {doctor.name}</h3>
          <p>Specialization: {doctor.specialization}</p>
        </div>
      )}

      <h3>Appointments</h3>

      {apps.length === 0 && <p>No appointments found</p>}

      {apps.map((a) => (
        <div
          key={a._id}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
          }}
        >
          <p><b>Patient:</b> {a.patient?.name}</p>
          <p><b>Date:</b> {a.date}</p>
          <p><b>Status:</b> {a.status}</p>
        </div>
      ))}
    </div>
  );
}
