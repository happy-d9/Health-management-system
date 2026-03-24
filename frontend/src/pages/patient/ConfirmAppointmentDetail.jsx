import { useNavigate, useLocation } from "react-router-dom";
import {
    User,
    Stethoscope,
    Calendar as CalIcon,
    Clock,
    MapPin,
    Star,
    Edit2,
    Check,
    MessageCircleQuestion
} from "lucide-react";
import {
    Button,
    Card,
    CardBody,
    FormLabel,
    FormControl
} from "react-bootstrap";
import { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import API from "../../service/api";
import { FaArrowLeft } from "react-icons/fa6";

const ConfirmAppointmentDetail = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    // const bookingData = location.state;
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(true);

    const [patientDetails, setPatientDetails] = useState({
        fullName: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        address: ""
    });

    const appointmentId = state?.appointmentId;
    const doctor = state?.doctor;
    const slot = state?.slot;
    const date = state?.date;
    const reason = state?.reason;
    const editPatientDetails = state?.patientDetails;

    const isEditMode = Boolean(state?.appointmentId);

    useEffect(() => {
        if (isEditMode && editPatientDetails) {
            setPatientDetails(editPatientDetails);
            setIsEditing(false);
        } else {
            const saved = localStorage.getItem("patientDetails");
            if (saved) {
                setPatientDetails(JSON.parse(saved));
                setIsEditing(false);
            }
        }
    }, [isEditMode, editPatientDetails]);

    const isPatientDetailsComplete = Object.values(patientDetails).every(Boolean);

    const hasExistingDetails = isPatientDetailsComplete;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPatientDetails((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    useEffect(() => {
        if (!isEditMode) {
            const fetchPatientData = async () => {
                try {
                    const token = localStorage.getItem("patient_token");
                    if (token) {
                        const response = await API.get("/patients/profile"
                            , { headers: { Authorization: `Bearer ${token}` } }
                        );

                        if (response.data) {
                            setPatientDetails({
                                fullName: response.data.fullName || "",
                                email: response.data.email || "",
                                phone: response.data.phone || "",
                                age: response.data.age || "",
                                gender: response.data.gender || "",
                                address: response.data.address || ""
                            });
                        }
                    }
                } catch (err) {
                    console.error("Failed to fetch patient data:", err);
                    // Fallback to localStorage
                    const saved = localStorage.getItem("patientDetails");
                    if (saved) {
                        setPatientDetails(JSON.parse(saved));
                    }
                }
            };

            fetchPatientData();
        }
    }, [isEditMode]);

    const handleSaveDetails = () => {
        if (!isPatientDetailsComplete) {
            alert("Please fill all patient details");
            return;
        }
        localStorage.setItem("patientDetails", JSON.stringify(patientDetails));
        setIsEditing(false);
    };

    const handleSubmit = async () => {
        if (!isPatientDetailsComplete) return;

        setLoading(true);
        try {
            const token = localStorage.getItem("patient_token");

            const payload = {
                doctorId: doctor._id,
                slotId: slot._id,
                date,
                time: slot.startTime,
                reason,
                patientDetails
            };

            if (isEditMode) {
                await API.post(`/appointment/update/${appointmentId}`, payload, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            else {
                await API.post("/appointment/", payload
                    , { headers: { Authorization: `Bearer ${token}` } }
                );
            }
            navigate("/appointment-success", {
                state: {
                    doctor,
                    slot,
                    date,
                    patientDetails,
                    reason
                }
            });
        } catch (error) {
            alert("Failed to save appointment");
        } finally {
            setLoading(false);
        }
    };
    if (!state || !doctor || !slot || !date) {
        return (
            <>
                <Header />
                <div className="container my-5 text-center">
                    <h3>No Appointment Data Found</h3>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <section className="site-confirm-appointment-main-wrap">
                <div className="container">
                    <div className="site-confirm-appointment-main">
                        <div className="site-appointment-list-main-heading">
                            <h2>{isEditMode ? "Edit Appointment" : "Confirm Appointment"}</h2>
                            <div className="site-appointment-list-btn">
                                <button type="button" onClick={() => navigate(-1)} className="common-btn"><FaArrowLeft className="site-arrow-icon" />Back</button>
                            </div>
                        </div>
                        <div className="site-confirm-appointment-cards-main">
                            <div className="row g-4">
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <Card className="site-card">
                                        <CardBody className="site-card-inner">
                                            <div className="d-flex justify-content-between align-items-center site-confirm-patient-main-title">
                                                <div className="d-flex align-items-center site-confirm-patient-title">
                                                    <User size={20} />
                                                    <h3>Patient Details</h3>
                                                </div>

                                                {/* {!isEditMode && hasExistingDetails && (
                                                    <Button size="sm" onClick={() => setIsEditing(true)} className="crud-btn">
                                                        <Edit2 size={18} className="site-crud-btn-icon" /> Edit
                                                    </Button>
                                                )}

                                                {isEditMode && (
                                                    <Button size="sm" onClick={handleSaveDetails} className="crud-btn">
                                                        <Check size={18} className="site-crud-btn-icon" /> Save
                                                    </Button>
                                                )} */}

                                                {!isEditing && hasExistingDetails && (
                                                    <Button size="sm" onClick={() => setIsEditing(true)} className="crud-btn">
                                                        <Edit2 size={18} className="site-crud-btn-icon" /> Edit
                                                    </Button>
                                                )}

                                                {isEditing && (
                                                    <Button size="sm" onClick={handleSaveDetails} className="crud-btn">
                                                        <Check size={18} className="site-crud-btn-icon" /> Save
                                                    </Button>
                                                )}

                                            </div>

                                            {!hasExistingDetails || isEditing ? (
                                                <div className="d-grid gap-3">
                                                    <div className="site-form-group">
                                                        <FormLabel className="site-label">Full Name *</FormLabel>
                                                        <FormControl
                                                            name="fullName"
                                                            value={patientDetails.fullName}
                                                            onChange={handleChange}
                                                            placeholder="Enter full name"
                                                            className="site-form-input"
                                                        />
                                                    </div>

                                                    <div className="site-form-group">
                                                        <FormLabel className="site-label">Email *</FormLabel>
                                                        <FormControl
                                                            type="email"
                                                            name="email"
                                                            value={patientDetails.email}
                                                            onChange={handleChange}
                                                            placeholder="example@mail.com"
                                                            className="site-form-input"
                                                        />
                                                    </div>

                                                    <div className="site-form-group">
                                                        <FormLabel className="site-label">Phone *</FormLabel>
                                                        <FormControl
                                                            type="tel"
                                                            name="phone"
                                                            value={patientDetails.phone}
                                                            onChange={handleChange}
                                                            placeholder="9845760125"
                                                            className="site-form-input"
                                                        />
                                                    </div>

                                                    <div className="site-form-group">
                                                        <FormLabel className="site-label">Age *</FormLabel>
                                                        <FormControl
                                                            type="number"
                                                            name="age"
                                                            value={patientDetails.age}
                                                            onChange={handleChange}
                                                            placeholder="Enter age"
                                                            className="site-form-input"
                                                            minLength={0.1}
                                                        />
                                                    </div>

                                                    <div className="site-form-group">
                                                        <FormLabel className="site-label">Gender *</FormLabel>
                                                        <FormControl
                                                            as="select"
                                                            name="gender"
                                                            value={patientDetails.gender}
                                                            onChange={handleChange}
                                                            className="site-form-input"
                                                        >
                                                            <option value="">Select Gender</option>
                                                            <option value="Male">Male</option>
                                                            <option value="Female">Female</option>
                                                            <option value="Other">Other</option>
                                                        </FormControl>
                                                    </div>

                                                    <div className="site-form-group">
                                                        <FormLabel className="site-label">Address *</FormLabel>
                                                        <FormControl
                                                            as="textarea"
                                                            rows={3}
                                                            name="address"
                                                            value={patientDetails.address}
                                                            onChange={handleChange}
                                                            placeholder="Enter full address"
                                                            className="site-form-input"
                                                        />
                                                    </div>

                                                </div>
                                            ) : (
                                                <div className="site-patient-details-main">
                                                    <div className="site-patient-group d-flex justify-content-between align-items-center">
                                                        <h5>Name :</h5> <p>{patientDetails.fullName}</p>
                                                    </div>
                                                    <div className="site-patient-group d-flex justify-content-between align-items-center">
                                                        <h5>Email :</h5> <p>{patientDetails.email}</p>
                                                    </div>
                                                    <div className="site-patient-group d-flex justify-content-between align-items-center">
                                                        <h5>Phone :</h5> <p>{patientDetails.phone}</p>
                                                    </div>
                                                    <div className="site-patient-group d-flex justify-content-between align-items-center">
                                                        <h5>Age :</h5> <p>{patientDetails.age}</p>
                                                    </div>
                                                    <div className="site-patient-group d-flex justify-content-between align-items-center">
                                                        <h5>Gender :</h5> <p>{patientDetails.gender}</p>
                                                    </div>
                                                    <div className="site-patient-group d-flex justify-content-between align-items-start">
                                                        <h5>Address :</h5> <p>{patientDetails.address}</p>
                                                    </div>
                                                </div>
                                            )}

                                        </CardBody>
                                    </Card>
                                </div>

                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <Card className="site-card">
                                        <CardBody className="site-card-inner">
                                            <div className="d-flex align-items-center gap-2 site-confirm-patient-title">
                                                <Stethoscope size={20} />
                                                <h3>Appointment Details</h3>
                                            </div>

                                            <div className="d-flex gap-3 site-confirm-doctor-info align-items-center">
                                                <div className="site-confirm-doctor-img">
                                                    <img
                                                        src={doctor.doctor_img}
                                                        alt={doctor.name}
                                                        width="70"
                                                        height="70"
                                                        className="rounded-circle"
                                                    />
                                                </div>
                                                <div className="site-confirm-doctor-content">
                                                    <h6 className="m-0">{doctor.name}</h6>
                                                    <p className="text-primary small m-0">{doctor.specialization}</p>
                                                    <div className="d-flex align-items-center gap-1">
                                                        <Star size={14} className="text-warning" />
                                                        <span className="small site-small-text">{doctor.rating}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="site-confirm-doctor-box d-flex gap-3 align-items-center">
                                                <CalIcon size={20} className="site-confirm-doctor-icon" />
                                                <div>
                                                    <small>Date</small>
                                                    <p className="m-0 fw-semibold">
                                                        {new Date(date).toDateString()}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="site-confirm-doctor-box d-flex gap-3 align-items-center">
                                                <Clock size={20} className="site-confirm-doctor-icon" />
                                                <div>
                                                    <small>Time</small>
                                                    <p className="m-0 fw-semibold">{slot.startTime} - {slot.endTime}</p>
                                                </div>
                                            </div>

                                            <div className="site-confirm-doctor-box d-flex gap-3 align-items-center">
                                                <MapPin size={20} className="site-confirm-doctor-icon" />
                                                <div>
                                                    <small>Location</small>
                                                    <p className="m-0 fw-semibold">{doctor.hospital}</p>
                                                </div>
                                            </div>

                                            {reason && (
                                                <div className="site-confirm-doctor-box d-flex gap-3 align-items-center">
                                                    <MessageCircleQuestion size={20} className="site-confirm-doctor-icon" />
                                                    <div>
                                                        <small>Reason</small>
                                                        <p className="m-0">{reason}</p>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="site-confirm-doctor-box d-flex gap-3 justify-content-between">
                                                <span>Consultation Fee</span>
                                                <h6>${doctor.fee}</h6>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </div>

                            </div>
                        </div>
                        <div className="site-confirm-appointment-card-btn">
                            <Card className="site-card">
                                <CardBody className="site-card-inner">
                                    {/* <Button
                                        size="lg"
                                        className="confirm-btn w-100"
                                        onClick={handleSubmit}
                                        disabled={!isPatientDetailsComplete || loading}
                                    > */}
                                    <Button
                                        size="lg"
                                        className="confirm-btn w-100"
                                        onClick={handleSubmit}
                                        disabled={isEditing || !isPatientDetailsComplete || loading}
                                    >

                                        {loading
                                            ? "Please wait..."
                                            : isEditMode
                                                ? "Update Appointment"
                                                : "Confirm Appointment"}
                                    </Button>

                                    {!isPatientDetailsComplete && (
                                        <p className="text-danger text-center mt-2">
                                            Please fill all fields.
                                        </p>
                                    )}
                                </CardBody>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default ConfirmAppointmentDetail;