import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { MdOutlineCalendarToday } from "react-icons/md";
import { SettingsIcon, StethoscopeIcon } from "lucide-react";
import { FiFileText, FiUser } from "react-icons/fi";
import API from "../../service/api";
import { useEffect, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { CgClose } from "react-icons/cg";

export default function PatientDashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("patient_token");
      const res = await API.get("/patients/upcoming", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data);
      console.log(res.data);
    } catch (err) {
      console.error("Failed to fetch appointments", err);
    }
  };

  const toggleMenu = (id) => {
    setOpenMenuId(prev => (prev === id ? null : id));
  };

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

  const upcomingAppointments = appointments.filter((app) => {
    const isUpcoming = new Date(app.date) >= new Date();
    if (!isUpcoming) return false;

    if (filterStatus === "all") return app.status === "booked";

    return app.status === filterStatus;
  });

  const handleViewAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setShowModal(true);
  };

  return (
    <>
      <Header />
      <section className="site-patient-main-wrap">
        <div className="container">
          <div className="site-patient-main">
            <div className="site-patient-main-top">
              <div className="row">
                <div className="col col-lg-4 col-md-6 col-sm-12">
                  <div className="site-patient-main-col-inner">
                    <div className="site-patient-main-col-img icon-dark-green">
                      <MdOutlineCalendarToday className="site-icon icon-dark-green-img" />
                    </div>
                    <div className="site-patient-main-col-content">
                      <h4>{upcomingAppointments.length}</h4>
                      <p>Upcoming</p>
                    </div>
                  </div>
                </div>
                <div className="col col-lg-4 col-md-6 col-sm-12">
                  <div className="site-patient-main-col-inner">
                    <div className="site-patient-main-col-img icon-green">
                      <FiFileText className="site-icon icon-green-img" />
                    </div>
                    <div className="site-patient-main-col-content">
                      <h4>5</h4>
                      <p>Reports</p>
                    </div>
                  </div>
                </div>
                <div className="col col-lg-4 col-md-6 col-sm-12">
                  <div className="site-patient-main-col-inner">
                    <div className="site-patient-main-col-img icon-red">
                      <StethoscopeIcon className="site-icon icon-red-img" />
                    </div>
                    <div className="site-patient-main-col-content">
                      <h4>{appointments.length}</h4>
                      <p>Doctors</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="site-patient-main-middle">
              <div className="row">
                <div className="col col-xl-3 col-lg-6 col-md-6 col-sm-12">
                  <div className="site-patient-main-col-inner" onClick={() => navigate("/appointment")}>
                    <div className="site-patient-main-col-img icon-dark-green">
                      <MdOutlineCalendarToday className="site-icon icon-dark-green-img" />
                    </div>
                    <div className="site-patient-main-col-content">
                      <h4>Book Appointment</h4>
                      <p>Schedule a visit</p>
                    </div>
                  </div>
                </div>
                <div className="col col-xl-3 col-lg-6 col-md-6 col-sm-12">
                  <div className="site-patient-main-col-inner" onClick={() => navigate("/patient-appointment")}>
                    <div className="site-patient-main-col-img icon-green">
                      <FiFileText className="site-icon icon-green-img" />
                    </div>
                    <div className="site-patient-main-col-content">
                      <h4>My Appointment</h4>
                      <p>View your appointments</p>
                    </div>
                  </div>
                </div>
                <div className="col col-xl-3 col-lg-6 col-md-6 col-sm-12">
                  <div className="site-patient-main-col-inner" onClick={() => navigate("/doctors")}>
                    <div className="site-patient-main-col-img icon-blue">
                      <FiUser className="site-icon icon-blue-img" />
                    </div>
                    <div className="site-patient-main-col-content">
                      <h4>View Doctors</h4>
                      <p>Browse specialists</p>
                    </div>
                  </div>
                </div>
                <div className="col col-xl-3 col-lg-6 col-md-6 col-sm-12">
                  <div className="site-patient-main-col-inner" onClick={() => navigate("/patient-profile")}>
                    <div className="site-patient-main-col-img icon-purple">
                      <SettingsIcon className="site-icon icon-purple-img" />
                    </div>
                    <div className="site-patient-main-col-content">
                      <h4>My Profile</h4>
                      <p>Update your details</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="site-patient-main-bottom">
              <div className="site-patient-main-heading">
                <div className="site-patient-main-img">
                  <MdOutlineCalendarToday className="site-icon" />
                </div>
                <div className="site-patient-main-title">
                  <h3>Upcoming Appointment</h3>
                </div>
              </div>
              <div className="site-patient-main-details">
                {/* <div className="site-patient-main-status-list">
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
                    className={`status-btn ${filterStatus === "cancelled" ? "active" : ""}`}
                    onClick={() => setFilterStatus("cancelled")}
                  >
                    Cancelled
                  </button>
                </div> */}
                {upcomingAppointments.length > 0 ? (
                  upcomingAppointments.map((app) => (
                    <div className="site-patient-list" key={app._id}
                      onClick={() => handleViewAppointment(app)}>
                      <div className="site-patient-list-content">
                        <div className="site-patient-list-icon">
                          <StethoscopeIcon className="site-icon" />
                        </div>
                        <div className="site-patient-list-detail">
                          <h3>{app.patientDetails?.fullName}</h3>
                          <p>{app.doctor?.name}</p>
                          {/* <h3>{app.doctor?.name}</h3> */}
                          {/* <p>{app.doctor?.specialization}</p> */}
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
                              toggleMenu(app._id);
                            }}
                          >
                            <BsThreeDotsVertical className="site-icon" />
                          </div>

                          {openMenuId === app._id && (
                            <div className="site-patient-menu-dropdown">
                              <button
                                disabled={app.status === "cancelled"}
                                onClick={() => navigate(`/appointment/update/${app._id}`)}
                              >
                                Edit
                              </button>
                              <button
                                className="danger"
                                disabled={app.status === "cancelled"}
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
                  <p>No upcoming appointments</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section >

      {showModal && selectedAppointment && (
        <div className="appointment-modal-overlay site-appointment-modal" onClick={() => setShowModal(false)}>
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
}