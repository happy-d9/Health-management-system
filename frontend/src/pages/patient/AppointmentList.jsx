import React, { useEffect, useState } from "react";
import { StethoscopeIcon } from "lucide-react";
import API from "../../service/api";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { MdOutlineCalendarToday } from "react-icons/md";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { CgClose } from "react-icons/cg";
import { FaArrowLeft } from "react-icons/fa6";

const AppointmentList = () => {
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [openMenuId, setOpenMenuId] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem("patient_token");
            if (!token) {
                setError("Please login as patient");
                return;
            }

            const res = await API.get("/patients/", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setAppointments(res.data || []);
            console.log(res.data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load appointments");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const handleCancel = async (id) => {
        if (!window.confirm("Are you sure you want to cancel?")) return;

        try {
            const token = localStorage.getItem("patient_token");
            await API.delete(`/appointment/delete/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            fetchAppointments();
        } catch (err) {
            console.error("Cancel failed", err);
        }
    };

    const filteredAppointments = appointments.filter((app) => {
        if (filterStatus === "all") return true;
        return app.status?.toLowerCase() === filterStatus;
    });

    return (
        <>
            <Header />

            <section className="site-appointment-list-main-wrap">
                <div className="container">
                    <div className="site-appointment-list-main">
                        <div className="site-patient-main-bottom">
                            <div className="site-patient-appointment-top-list-main">
                                <div className="site-patient-main-heading">
                                    <div className="site-patient-main-img">
                                        <MdOutlineCalendarToday className="site-icon" />
                                    </div>
                                    <div className="site-patient-main-title">
                                        <h2>Appointments</h2>
                                    </div>
                                </div>
                                <div className="site-patient-main-btn">
                                    <button
                                        type="button"
                                        onClick={() => navigate(-1)}
                                        className="common-btn"
                                    >
                                        <FaArrowLeft className="site-arrow-icon" /> Back to Dashboard
                                    </button>
                                </div>
                            </div>
                            <div className="site-patient-main-details">
                                <div className="site-patient-main-status-list">
                                    <button
                                        className={`status-btn ${filterStatus === "all" ? "active" : ""}`}
                                        onClick={() => setFilterStatus("all")}
                                    >
                                        All
                                    </button>
                                    <button
                                        className={`status-btn ${filterStatus === "booked" ? "active" : ""}`}
                                        onClick={() => setFilterStatus("booked")}
                                    >
                                        Booked
                                    </button>
                                    <button
                                        className={`status-btn ${filterStatus === "completed" ? "active" : ""}`}
                                        onClick={() => setFilterStatus("completed")}
                                    >
                                        Completed
                                    </button>
                                    <button
                                        className={`status-btn ${filterStatus === "cancelled" ? "active" : ""}`}
                                        onClick={() => setFilterStatus("cancelled")}
                                    >
                                        Cancelled
                                    </button>
                                </div>
                                {filteredAppointments.length > 0 ? (
                                    filteredAppointments.map((app) => (
                                        <div
                                            className="site-patient-list"
                                            key={app._id}
                                            onClick={() => {
                                                setSelectedAppointment(app);
                                                setShowModal(true);
                                            }}
                                        >
                                            {/* <div className="site-patient-list" key={app._id}> */}
                                            <div className="site-patient-list-content">
                                                <div className="site-patient-list-icon">
                                                    <StethoscopeIcon className="site-icon" />
                                                </div>
                                                <div className="site-patient-list-detail">
                                                    <h3>{app.patientDetails?.fullName}</h3>
                                                    <p>{app.doctor?.name}</p>
                                                </div>
                                            </div>
                                            <div className="site-patient-list-middle-content">
                                                <h5>{new Date(app.date).toLocaleDateString()}</h5>
                                                <p>{app.time}</p>
                                            </div>
                                            <div className="site-patient-list-last-content">
                                                <p className={`site-patient-status ${app.status?.toLowerCase()}`}>
                                                    {app.status}
                                                </p>
                                                <div className="site-patient-menu">
                                                    <div
                                                        className="site-patient-menu-icon"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setOpenMenuId(openMenuId === app._id ? null : app._id)
                                                        }}
                                                    >
                                                        <BsThreeDotsVertical className="site-icon" />
                                                    </div>
                                                    {openMenuId === app._id && (
                                                        <div className="site-patient-menu-dropdown">
                                                            <button
                                                                disabled={app.status === "cancelled" || app.status === "completed"}
                                                                onClick={() =>
                                                                    navigate(`/appointment/update/${app._id}`)
                                                                }
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                className="danger"
                                                                disabled={app.status === "cancelled" || app.status === "completed"}
                                                                onClick={() => handleCancel(app._id)}
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                        </div>
                                    ))
                                ) : (
                                    <p>No appointments found</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {showModal && selectedAppointment && (
                <div className="appointment-modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="appointment-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="site-appointment-modal-main">
                            <div className="site-appointment-modal-heading">
                                <h2>Appointment Details</h2>
                            </div>
                            <div className="site-appointment-modal-close">
                                <button className="close-btn" onClick={() => setShowModal(false)}>
                                    <CgClose className="site-icon" />
                                </button>
                            </div>
                        </div>
                        <div className="site-appointment-modal-content">
                            <div className="site-appointment-model-content-heading">
                                <h3>Patient Details</h3>
                            </div>
                            <div className="site-appointment-model-details">
                                <div className="site-appointment-detail">
                                    <strong>Full Name :</strong>
                                    <p>{selectedAppointment.patientDetails?.fullName}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Email :</strong>
                                    <p>{selectedAppointment.patientDetails?.email}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Phone :</strong>
                                    <p>{selectedAppointment.patientDetails?.phone}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Age :</strong>
                                    <p>{selectedAppointment.patientDetails?.age}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Gender :</strong>
                                    <p>{selectedAppointment.patientDetails?.gender}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Address :</strong>
                                    <p>{selectedAppointment.patientDetails?.address}</p>
                                </div>
                            </div>
                            <div className="site-appointment-model-content-heading">
                                <h3>Doctor Details</h3>
                            </div>
                            <div className="site-appointment-model-details">
                                <div className="site-appointment-detail">
                                    <strong>Doctor Name :</strong>
                                    <p>{selectedAppointment.doctor?.name}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Specialization :</strong>
                                    <p>{selectedAppointment.doctor?.specialization}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Fee :</strong>
                                    <p>${selectedAppointment.doctor?.fee}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Hospital :</strong>
                                    <p>{selectedAppointment.doctor?.hospital}</p>
                                </div>
                            </div>
                            <div className="site-appointment-model-content-heading">
                                <h3>Appointment</h3>
                            </div>
                            <div className="site-appointment-model-details">
                                <div className="site-appointment-detail">
                                    <strong>Date:</strong>
                                    <p>{new Date(selectedAppointment.date).toLocaleDateString()}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Time :</strong>
                                    <p> {selectedAppointment.time}</p>
                                </div>
                                <div className="site-appointment-detail">
                                    <strong>Status :</strong>
                                    <p className={`site-patient-status ${selectedAppointment.status?.toLowerCase()}`}>
                                        {selectedAppointment.status}
                                    </p>
                                </div>
                                {selectedAppointment.reason &&
                                    selectedAppointment.reason.trim() !== "-" && (
                                        <div className="site-appointment-detail">
                                            <strong>Reason:</strong>
                                            <p>{selectedAppointment.reason || "-"}</p>
                                        </div>
                                    )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
};

export default AppointmentList;
