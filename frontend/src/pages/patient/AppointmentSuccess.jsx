import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
    Calendar,
    Clock,
    MapPin,
    User,
    CheckCircle2
} from "lucide-react";
import { Card, Button } from "react-bootstrap";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const AppointmentSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const bookingData = location.state;

    if (!bookingData) {
        return (
            <div className="min-h-screen d-flex justify-content-center align-items-center">
                <Card className="p-4 text-center">
                    <h4>No Appointment Data Found</h4>
                    <Link to="/patient/book-appointment">
                        <Button className="mt-3 common-btn">Book Appointment</Button>
                    </Link>
                </Card>
            </div>
        );
    }
    const {
        doctor,
        date,
        slot: selectedSlot,
        patientDetails,        
    } = bookingData;

    return (
        <div>
            <Header />
            <section className="site-success-main-wrap">
                <div className="container">
                    <div className="site-success-main">
                        <div className="site-success-card">

                            <div className="site-success-icon-wrap">
                                <CheckCircle2 size={70} className="site-success-icon" />
                            </div>

                            <h2 className="site-success-title">Appointment Successful!</h2>
                            <p className="site-success-description">
                                Your appointment has been booked successfully. You will
                                receive a confirmation shortly.
                            </p>

                            <Card className="site-success-summary">
                                <div className="d-flex gap-3 align-items-center site-success-doctor">
                                    <div className="site-success-img">
                                        <img
                                            src={doctor.doctor_img}
                                            alt={doctor.name}
                                            className="rounded-circle"
                                        />
                                    </div>
                                    <div className="site-success-doctor-content">
                                        <h6>{doctor.name}</h6>
                                        <span>{doctor.specialization}</span>
                                    </div>
                                </div>
                                <div className="site-success-detail">
                                    <div className="d-flex justify-content-between site-success-doctor-box">
                                        <div className="d-flex align-items-center gap-2 site-success-doctor-box-heading">
                                            <User className="site-success-doctor-heading-icon" />
                                            <span>Patient</span>
                                        </div>
                                        <span>{patientDetails.fullName}</span>
                                    </div>

                                    <div className="d-flex justify-content-between site-success-doctor-box">
                                        <div className="d-flex align-items-center gap-2 site-success-doctor-box-heading">
                                            <Calendar className="site-success-doctor-heading-icon" />
                                            <span>Date</span>
                                        </div>
                                        <span> {new Date(date).toDateString()}</span>
                                    </div>

                                    <div className="d-flex justify-content-between site-success-doctor-box">
                                        <div className="d-flex align-items-center gap-2 site-success-doctor-box-heading">
                                            <Clock className="site-success-doctor-heading-icon" />
                                            <span>Time</span>
                                        </div>
                                        <span>{selectedSlot.startTime} - {selectedSlot.endTime}</span>
                                    </div>

                                    <div className="d-flex justify-content-between site-success-doctor-box">
                                        <div className="d-flex align-items-center gap-2 site-success-doctor-box-heading">
                                            <MapPin className="site-success-doctor-heading-icon" />
                                            <span>Location</span>
                                        </div>
                                        <span className="text-end">{doctor.hospital}</span>
                                    </div>
                                </div>
                            </Card>

                            <div className="site-success-btn">
                                <Button
                                    className="w-100 fw-semibold confirm-btn"
                                    onClick={() => navigate("/patients")}
                                >
                                    Go to Dashboard
                                </Button>

                                <Button
                                    className="w-100 outline-btn"
                                    onClick={() => navigate("/doctors")}
                                >
                                    Book Another Appointment
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default AppointmentSuccess;
