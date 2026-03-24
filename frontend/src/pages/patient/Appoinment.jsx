import { useEffect, useState } from "react";
import { Clock, MapPin, Star } from "lucide-react";
import "react-calendar/dist/Calendar.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Calendar from "react-calendar";
import { Calendar4 } from "react-bootstrap-icons";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaStethoscope } from "react-icons/fa6";
import API from "../../service/api";

const Appoinment = () => {
    const { id } = useParams();   // appointment id
    const isEdit = Boolean(id);

    const location = useLocation();
    const navigate = useNavigate();
    const doctorFromState = location.state || null;

    //  State
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(doctorFromState);

    const [date, setDate] = useState(null);
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [reason, setReason] = useState("");
    const [appointment, setAppointment] = useState(null);
    // edit mode
    const [editSlotId, setEditSlotId] = useState(null);

    // Doctor find 
    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await API.get("/doctor/view");
                const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
                setDoctors(list);
            } catch (err) {
                console.error("Doctor fetch error", err);
            }
        };
        fetchDoctors();
    }, []);

    useEffect(() => {
        if (!selectedDoctor && doctors.length > 0) {
            setSelectedDoctor(doctors[0]);
        }
    }, [doctors, selectedDoctor]);

    //   Find Appointment For Edit Mode
    useEffect(() => {
        if (!isEdit || doctors.length === 0) return;

        const fetchAppointment = async () => {
            try {
                const token = localStorage.getItem("patient_token");
                const res = await API.get(`/appointment/appointment/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const appt = res.data;
                setAppointment(appt);

                //  find full doctor from doctors list
                const fullDoctor = doctors.find(
                    (doc) => doc._id === appt.doctor._id
                );

                if (fullDoctor) {
                    setSelectedDoctor(fullDoctor);
                }

                setDate(new Date(appt.date));
                setReason(appt.reason || "");
                setEditSlotId(appt.slot);

            } catch (err) {
                console.error("Edit fetch error", err);
            }
        };

        fetchAppointment();
    }, [id, isEdit, doctors]);

    // Calendar disable

    const tileDisabled = ({ date }) => {
        if (!selectedDoctor) return true;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (date < today) return true;

        const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
        const availableDays = selectedDoctor.availability?.map((a) => a.day) || [];

        return !availableDays.includes(dayName);
    };
   
    // Find Slots
    useEffect(() => {
        if (!date || !selectedDoctor?._id) return;
        const day = date.toLocaleDateString("en-US", { weekday: "short" });

        API.get("/slots/", {
            params: { doctor: selectedDoctor._id, date: date.toISOString() },
        })
            .then((res) => {
                setSlots(res.data);
                if (isEdit && editSlotId) {
                    const oldSlot = res.data.find(s => s._id === editSlotId);
                    if (oldSlot) {
                        setSelectedSlot(oldSlot);
                    } else {
                        setSelectedSlot(null);
                    }
                } else {
                    setSelectedSlot(null);
                }
            })
            .catch(console.error);
    }, [date, selectedDoctor]);

    const isFormValid = selectedDoctor && date && selectedSlot;

    const isSlotDisabled = (slot, selectedDate) => {
        if (slot.isBooked && (!isEdit || slot._id !== selectedSlot?._id)) {
            return true;
        }

        const now = new Date();
        const [sh, sm] = slot.startTime.split(":").map(Number);
        const slotStart = new Date(selectedDate);
        slotStart.setHours(sh, sm, 0, 0);
        const isToday =
        selectedDate.toDateString() === now.toDateString();

    if (isToday && slotStart <= now) {
        return true;
    }

    return false;
        // const isSameDay = slotStart.toDateString() === now.toDateString();
        // return isSameDay && now >= slotStart;
    };

    const handleFinalSubmit = () => {
        navigate("/confirm-appointment", {
            state: {
                isEdit,
                appointmentId: id || null,
                doctor: selectedDoctor,
                date,
                slot: selectedSlot,
                reason
            }
        });
    };
    if (!selectedDoctor) return null;

    return (
        <div>
            <Header />
            <section className="site-appoinment-main-wrap">
                <div className="container">
                    <div className="site-appoinment-main">
                        <div className="site-appointment-list-main-heading">
                            <h2>{isEdit ? "Edit Appointment" : "Book Appointment"}</h2>
                            <div className="site-appointment-list-btn">
                                <button type="button" onClick={() => navigate(-1)} className="common-btn"><FaArrowLeft className="site-arrow-icon" />Back</button>
                            </div>
                        </div>
                        <div className="site-appoinment-cards-main">
                            <div className="row">
                                <div className="col-lg-6 col-md-5 col-sm-12">
                                    <div className="card-box">
                                        <div className="section-title">
                                            <FaStethoscope />
                                            <h3>Doctor Information</h3>
                                        </div>
                                        <div className="site-doctor-cards-col">
                                            <div className="site-doctor-card active">
                                                <div className="site-doctor-card-image">
                                                    <img
                                                        src={selectedDoctor.doctor_img}
                                                        alt={selectedDoctor.name}
                                                    />
                                                </div>

                                                <div className="site-doctor-card-info">
                                                    <h3 className="site-doctor-card-name">{selectedDoctor.name}</h3>
                                                    <p className="site-doctor-card-specialty">
                                                        {selectedDoctor.specialization}
                                                    </p>
                                                    <p className="site-doctor-card-experience">
                                                        {selectedDoctor.experience}+ years experience
                                                    </p>

                                                    <div className="site-doctor-card-rating-patients">
                                                        <div className="site-doctor-card-rating">
                                                            <Star className="site-doctor-card-rating-star" fill="currentColor" />
                                                            <span className="site-doctor-card-rating-text">{selectedDoctor.rating || 4.5}</span>
                                                            <span className="site-doctor-card-rating-count">(324)</span>
                                                        </div>

                                                        <p className="site-doctor-card-patients">980 + patients</p>
                                                    </div>

                                                    <div className="site-doctor-card-details">
                                                        <div className="site-doctor-card-detail-item">
                                                            <MapPin className="site-doctor-card-detail-icon" />
                                                            <span>{selectedDoctor.hospital}</span>
                                                        </div>

                                                        <div className="site-doctor-card-detail-item">
                                                            <Clock className="site-doctor-card-detail-icon" />
                                                            <span>
                                                                {selectedDoctor.availability
                                                                    ? selectedDoctor.availability.map((a) => a.day).join(", ")
                                                                    : "Not Available"}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="site-doctor-card-footer">
                                                        <div className="site-doctor-card-price">${selectedDoctor.fee}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="site-doctor-list-main">
                                            {doctors.map((doc) => (
                                                <div
                                                    key={doc._id}
                                                    className={`site-doctor-list ${selectedDoctor._id === doc._id ? "active" : ""}`}
                                                    onClick={() => {
                                                        setSelectedDoctor(doc);
                                                        setSelectedSlot(null);
                                                        setEditSlotId(null);
                                                    }}
                                                >
                                                    <div className="site-doctor-img">
                                                        <img
                                                            src={doc.doctor_img || "/doctor.png"}
                                                            alt={doc.name}
                                                        />
                                                    </div>
                                                    <div className="site-doctor-list-content">
                                                        <h4>{doc.name}</h4>
                                                        <p>{doc.specialization}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-7 col-sm-12">
                                    <div className="card-box">
                                        <div className="section-title">
                                            <Calendar4 />
                                            <h3>Select Date & Time</h3>
                                        </div>

                                        <div className="calendar-wrapper">
                                            <Calendar
                                                value={date}
                                                onChange={(d) => {
                                                    setDate(d);
                                                    setSelectedSlot(null);
                                                    setEditSlotId(null);
                                                }}
                                                tileDisabled={tileDisabled}
                                                showNeighboringMonth={false}   
                                            />
                                        </div>
                                        {date && (
                                            <div className="site-time-main-wrap">
                                                <div className="site-time-main">
                                                    <h4 className="site-select-time">Time Slots :</h4>
                                                    <div className="site-slots-status">
                                                        <div className="site-slot-status">
                                                            <div className="site-slot-box book"></div>
                                                            <h5>Booked</h5>
                                                        </div>
                                                        <div className="site-slot-status">
                                                            <div className="site-slot-box disable"></div>
                                                            <h5>Disabled</h5>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="time-slot-box">
                                                    {slots.length > 0 ? (
                                                        slots.map((slot) => {
                                                            const isExpired = isSlotDisabled(slot, date);

                                                            const currentSlotId =
                                                                appointment?.slot?._id || appointment?.slot;

                                                            const isCurrentSlot = isEdit && slot._id === currentSlotId;

                                                            const isBooked =
                                                                slot.isBooked && !isCurrentSlot;

                                                            return (
                                                                <button
                                                                    key={slot._id}
                                                                    disabled={isExpired || isBooked}
                                                                    onClick={() => {
                                                                        if (!isExpired && !isBooked) {
                                                                            setSelectedSlot(slot);
                                                                        }
                                                                    }}
                                                                    className={`time-slot
            ${selectedSlot?._id === slot._id ? "active" : ""}
            ${slot.isBooked ? "booked" : ""}
            ${isExpired ? "disabled" : ""}
          `}
                                                                >
                                                                    {slot.startTime} - {slot.endTime}
                                                                </button>
                                                            );
                                                        })
                                                    ) : (
                                                        <p>No time available</p>
                                                    )}
                                                </div>

                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card-box full-width">
                            <label className="reason-label">Reason for Visit (Optional)</label>

                            <textarea
                                className="reason-input"
                                placeholder="Describe your symptoms..."
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            ></textarea>

                            {isFormValid && (
                                <div className="summary-box">
                                    <h3>Appointment Summary</h3>
                                    <p><strong>Doctor:</strong> {selectedDoctor.name}</p>
                                    <p><strong>Date:</strong> {date.toDateString()}</p>
                                    <p><strong>Time:</strong> {selectedSlot.startTime} - {selectedSlot.endTime}</p>
                                    {reason && <p><strong>Reason:</strong> {reason}</p>}
                                </div>
                            )}

                            <button
                                className="confirm-btn"
                                disabled={!isFormValid}
                                onClick={handleFinalSubmit}
                            >
                                {isEdit ? "Update Appointment" : "Confirm Booking"}
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default Appoinment;

// import { useEffect, useState } from "react";
// import { Clock, MapPin, Star } from "lucide-react";
// import "react-calendar/dist/Calendar.css";
// import Header from "../../components/Header";
// import Footer from "../../components/Footer";
// import Calendar from "react-calendar";
// import { Calendar4 } from "react-bootstrap-icons";
// import { useLocation, useNavigate } from "react-router-dom";
// import { FaStethoscope } from "react-icons/fa6";
// import API from "../../service/api";

// const Appoinment = () => {
//     // const { state: doctor } = useLocation();
//     const location = useLocation();
//     const navigate = useNavigate();
//     const doctorFromState = location.state || null;
//     const [date, setDate] = useState(null);
//     const [slots, setSlots] = useState([]);
//     const [selectedSlot, setSelectedSlot] = useState(null);
//     const [reason, setReason] = useState("");
//     const [doctors, setDoctors] = useState([]);
//     // const [selectedDoctor, setSelectedDoctor] = useState(doctor);
//     const [selectedDoctor, setSelectedDoctor] = useState(doctorFromState);

//     const fetchDoctors = async () => {
//         try {
//             const res = await API.get("/doctor/view");
//             const doctorsArray = Array.isArray(res.data)
//                 ? res.data
//                 : res.data?.data || [];
//             setDoctors(doctorsArray);
//         } catch (err) {
//             console.error("API error:", err);
//             setDoctors([]);
//         }
//     };

//     useEffect(() => {
//         fetchDoctors();
//     }, []);
//     useEffect(() => {
//         if (!selectedDoctor && doctors.length > 0) {
//             setSelectedDoctor(doctors[0]);
//         }
//     }, [doctors, selectedDoctor]);
//     const tileDisabled = ({ date }) => {
//         if (!selectedDoctor) return true;
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         if (date < today) return true;

//         const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
//         const availableDays = selectedDoctor.availability?.map((a) => a.day) || [];

//         return !availableDays.includes(dayName);
//     };

//     //     useEffect(() => {
//     //         // if (!date) return;
//     //         if (!date || !selectedDoctor?._id) return;
//     //         const day = date.toLocaleDateString("en-US", { weekday: "short" });
//     //         const parsedDate = new Date(date);
//     //         parsedDate.setHours(0, 0, 0, 0);
//     //         // API.get("/slots/", {
//     //         //     params: { doctor: selectedDoctor._id, day },
//     //         // })
//     //         // API.get("/slots/", {
//     //         //     params: {
//     //         //         doctor: selectedDoctor._id,
//     //         //         date: date.toISOString(), // ✅ send full date
//     //         //     },
//     //         // })
//     //         API.get("/slots/", {
//     //             params: {
//     //                 doctor: selectedDoctor._id,
//     //                 date: date.toLocaleDateString("en-CA"),
//     //             },
//     //         })
//     //             .then((res) => (console.log(res.data), setSlots(res.data)))
//     //         .catch(console.error);
//     // }, [date, selectedDoctor]);
//     useEffect(() => {
//         if (!date || !selectedDoctor?._id) return;

//         API.get("/slots/", {
//             params: {
//                 doctor: selectedDoctor._id,
//                 date: date.toISOString(), // ✅ BEST (avoid format issues)
//             },
//         })
//             .then((res) => {
//                 console.log("Slots API Response:", res.data);
//                 setSlots(res.data);
//             })
//             .catch((err) => {
//                 console.error("API ERROR:", err);
//             });
//     }, [date, selectedDoctor]);
//     const isFormValid = selectedDoctor && date && selectedSlot;

//     // const isSlotDisabled = (slot, selectedDate) => {
//     //     if (slot.isBooked) return true;

//     //     const now = new Date();
//     //     const [sh, sm] = slot.startTime.split(":").map(Number);
//     //     const slotStart = new Date(selectedDate);
//     //     slotStart.setHours(sh, sm, 0, 0);
//     //     const isSameDay = slotStart.toDateString() === now.toDateString();
//     //     return isSameDay && now >= slotStart;
//     // };

//     const isSlotDisabled = (slot, selectedDate) => {
//     if (slot.isBooked) return true;

//     const now = new Date();

//     const [sh, sm] = slot.startTime.split(":").map(Number);

//     const slotDateTime = new Date(selectedDate);
//     slotDateTime.setHours(sh, sm, 0, 0);

//     // ✅ disable past slots (only for today)
//     const isToday =
//         selectedDate.toDateString() === now.toDateString();

//     if (isToday && slotDateTime <= now) {
//         return true;
//     }

//     return false;
// };
//     const handleFinalSubmit = () => {
//         navigate("/confirm-appointment", {
//             state: { doctor: selectedDoctor, date, slot: selectedSlot, reason },
//         });
//     };
//     if (!selectedDoctor) return null;

//     return (
//         <div>
//             <Header />
//             <section className="site-appoinment-main-wrap">
//                 <div className="container">
//                     <div className="site-appoinment-main">
//                         <h2 className="text-3xl font-bold mb-6">Book Appointment</h2>

//                         <div className="site-appoinment-cards-main">
//                             <div className="row">
//                                 <div className="col-lg-6 col-md-5 col-sm-12">
//                                     <div className="card-box">
//                                         <div className="section-title">
//                                             <FaStethoscope />
//                                             <h3>Doctor Information</h3>
//                                         </div>
//                                         <div className="site-doctor-cards-col">
//                                             <div className="site-doctor-card active">
//                                                 <div className="site-doctor-card-image">
//                                                     <img
//                                                         src={selectedDoctor.doctor_img || "/doctor.png"}
//                                                         alt={selectedDoctor.name}
//                                                     />
//                                                 </div>

//                                                 <div className="site-doctor-card-info">
//                                                     <h3 className="site-doctor-card-name">{selectedDoctor.name}</h3>
//                                                     <p className="site-doctor-card-specialty">
//                                                         {selectedDoctor.specialization}
//                                                     </p>
//                                                     <p className="site-doctor-card-experience">
//                                                         {selectedDoctor.experience}+ years experience
//                                                     </p>

//                                                     <div className="site-doctor-card-rating-patients">
//                                                         <div className="site-doctor-card-rating">
//                                                             <Star className="site-doctor-card-rating-star" fill="currentColor" />
//                                                             <span>{selectedDoctor.rating || 4.5}</span>
//                                                             <span className="site-doctor-card-rating-count">(324)</span>
//                                                         </div>

//                                                         <p className="site-doctor-card-patients">980 + patients</p>
//                                                     </div>

//                                                     <div className="site-doctor-card-details">
//                                                         <div className="site-doctor-card-detail-item">
//                                                             <MapPin className="site-doctor-card-detail-icon" />
//                                                             <span>{selectedDoctor.hospital}</span>
//                                                         </div>

//                                                         <div className="site-doctor-card-detail-item">
//                                                             <Clock className="site-doctor-card-detail-icon" />
//                                                             <span>
//                                                                 {selectedDoctor.availability
//                                                                     ? selectedDoctor.availability.map((a) => a.day).join(", ")
//                                                                     : "Not Available"}
//                                                             </span>
//                                                         </div>
//                                                     </div>

//                                                     <div className="site-doctor-card-footer">
//                                                         <div className="site-doctor-card-price">${selectedDoctor.fee}</div>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         <div className="site-doctor-list-main">
//                                             {doctors.map((doc) => (
//                                                 <div
//                                                     key={doc._id}
//                                                     className={`site-doctor-list ${selectedDoctor._id === doc._id ? "active" : ""}`}
//                                                     onClick={() => setSelectedDoctor(doc)}
//                                                 >
//                                                     <div className="site-doctor-img">
//                                                         <img
//                                                             src={doc.doctor_img || "/doctor.png"}
//                                                             alt={doc.name}
//                                                         />
//                                                     </div>
//                                                     <div className="site-doctor-list-content">
//                                                         <h4>{doc.name}</h4>
//                                                         <p>{doc.specialization}</p>
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="col-lg-6 col-md-7 col-sm-12">
//                                     <div className="card-box">
//                                         <div className="section-title">
//                                             <Calendar4 />
//                                             <h3>Select Date & Time</h3>
//                                         </div>

//                                         <div className="calendar-wrapper">
//                                             <Calendar
//                                                 onChange={setDate}
//                                                 value={date}
//                                                 tileDisabled={tileDisabled}
//                                             />
//                                         </div>

//                                         {date && (
//                                             <div className="site-time-main-wrap">
//                                                 <div className="site-time-main">
//                                                     <h4 className="site-select-time">Time Slots :</h4>
//                                                     <div className="site-slots-status">
//                                                         <div className="site-slot-status">
//                                                             <div className="site-slot-box book"></div>
//                                                             <h5>Booked</h5>
//                                                         </div>
//                                                         <div className="site-slot-status">
//                                                             <div className="site-slot-box disable"></div>
//                                                             <h5>Disabled</h5>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                                 <div className="time-slot-box">
//                                                     {slots.length > 0 ? (
//                                                         slots.map((slot) => {
//                                                             const isExpired = isSlotDisabled(slot, date);
//                                                             const isBooked = slot.isBooked;

//                                                             return (
//                                                                 <button
//                                                                     key={slot._id}
//                                                                     disabled={isExpired || isBooked}
//                                                                     onClick={() => !(isExpired || isBooked) && setSelectedSlot(slot)}
//                                                                     className={`time-slot
//                                     ${selectedSlot?._id === slot._id ? "active" : ""}
//                                     ${isBooked ? "booked" : ""}
//                                     ${isExpired ? "disabled" : ""}
//                                   `}
//                                                                 >
//                                                                     {slot.startTime} - {slot.endTime}
//                                                                 </button>
//                                                             );
//                                                         })
//                                                     ) : (
//                                                         <p>No time available</p>
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="card-box full-width">
//                             <label className="reason-label">Reason for Visit (Optional)</label>

//                             <textarea
//                                 className="reason-input"
//                                 placeholder="Describe your symptoms..."
//                                 value={reason}
//                                 onChange={(e) => setReason(e.target.value)}
//                             ></textarea>

//                             {isFormValid && (
//                                 <div className="summary-box p-4 bg-gray-100 rounded-lg">
//                                     <h3 className="text-xl font-semibold mb-2">Appointment Summary</h3>
//                                     <p><strong>Doctor:</strong> {selectedDoctor.name}</p>
//                                     <p><strong>Date:</strong> {date.toDateString()}</p>
//                                     <p><strong>Time:</strong> {selectedSlot.startTime} - {selectedSlot.endTime}</p>
//                                     {reason && <p><strong>Reason:</strong> {reason}</p>}
//                                 </div>
//                             )}

//                             <button
//                                 className="confirm-btn"
//                                 disabled={!isFormValid}
//                                 onClick={handleFinalSubmit}
//                             >
//                                 Confirm Booking
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//             <Footer />
//         </div>
//     );
// };

// export default Appoinment;
