import React from "react";

export default function DoctorCard({ doctor, onSelect }) {
  const user = doctor.user || {};

  return (
    <div style={{ border:"1px solid #ccc", padding:"15px", borderRadius:"8px", marginBottom:"10px" }}>
      <h3>Dr. {user.name}</h3>
      <p><strong>Speciality:</strong> {doctor.speciality}</p>
      <button onClick={() => onSelect(doctor)}>Book Appointment</button>
    </div>
  );
}
