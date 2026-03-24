import React, { useEffect, useState } from 'react';
import { Search, MapPin, Clock, Calendar, Star } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useNavigate } from 'react-router-dom';
import API from "../../service/api";
import { isPatient } from '../../utils/auth';

const Doctor = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');

    const [data, setdata] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const res = await API.get("/doctor/view");

            const doctorsArray = Array.isArray(res.data)
                ? res.data
                : res.data?.data || [];

            setdata(doctorsArray);
            console.log("Doctors:", doctorsArray);
        } catch (err) {
            console.error("API error:", err);
            setdata([]);
        }
    };

    const specialties = [
        "All Specialties",
        ...Array.from(
            new Set(
                data
                    .map(doc => doc.specialization)
                    .filter(Boolean)
            )
        )
    ];

    const filteredDoctors = Array.isArray(data)
        ? data.filter((doctor) => {
            const matchesSearch =
                doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.specialization
                    ?.toLowerCase()
                    .includes(searchTerm.toLowerCase());

            const matchesSpecialty =
                selectedSpecialty === "All Specialties" ||
                doctor.specialization === selectedSpecialty;
            return matchesSearch && matchesSpecialty;
        })
        : [];
    // const handleBook = (doctor) => {
    //     const token = localStorage.getItem("token");

    //     if (!token) {
    //         navigate("/login", {
    //             state: {
    //                 redirectTo: "/appointment",
    //                 doctor: doctor
    //             }
    //         });
    //     } else {
    //         navigate("/appointment", { state: doctor });
    //     }
    // };


    // const handleBook = (doctor) => {
    //     const token = localStorage.getItem("token");
    //     const user = JSON.parse(localStorage.getItem("patient"));

    //     if (!token || !user) {
    //         navigate("/login", {
    //             state: {
    //                 redirectTo: "/appointment",
    //                 doctor
    //             }
    //         });
    //         return;
    //     }
    //     if (user.role !== "patient") {
    //         alert("Only patients can book appointments");
    //         return;
    //     }
    //     navigate("/appointment", { state: doctor });
    // };

    const handleBook = (doctor) => {
        if (!isPatient()) {
            navigate("/login", {
                state: {
                    redirectTo: "/appointment",
                    doctor
                }
            });
            return;
        }

        navigate("/appointment", { state: doctor });
    };

    // const handleBook = (doctor) => {
    //     navigate("/appointment", { state: doctor });
    // };
    return (
        <div>
            <Header />
            <section className="site-doctor-main-wrap">
                <div className="container">
                    <div className="site-doctor-main">
                        <div className="site-common-heading">
                            <h2 className="site-heading">
                                Our Expert <span className="gradient-text">Doctors</span>
                            </h2>
                            <p className="site-description">
                                Find and book appointments with highly qualified doctors across various specialties.
                            </p>
                        </div>

                        <div className="site-doctor-main-content">
                            <div className="site-doctor-main-top-bar row">
                                <div className="site-doctor-search-box col-lg-8 col-md-8 col-sm-8">
                                    <input
                                        type="text"
                                        placeholder="Search doctors by name or specialty..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    <Search className="site-doctor-search-icon" />
                                </div>

                                <div className="site-doctor-filter-dropdown col-lg-4 col-md-4 col-sm-4">
                                    <select
                                        value={selectedSpecialty}
                                        onChange={(e) => setSelectedSpecialty(e.target.value)}
                                    >
                                        {specialties.map((specialty, index) => (
                                            <option key={index} value={specialty}>
                                                {specialty}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="site-doctor-cards-row row">
                                {filteredDoctors.length > 0 ? (
                                    filteredDoctors.map((doctor) => (
                                        <div className="site-doctor-cards-col col-lg-4 col-md-6 col-sm-6">
                                            <div key={doctor._id} className="site-doctor-card">
                                                <div className="site-doctor-card-image">
                                                    <img src={doctor.doctor_img || "/doctor.png"}
                                                        alt={doctor.name}
                                                    />
                                                </div>

                                                <div className="site-doctor-card-info">
                                                    <h3 className="site-doctor-card-name">{doctor.name}</h3>
                                                    <p className="site-doctor-card-specialty">{doctor.specialization}</p>
                                                    <p className="site-doctor-card-experience">{doctor.experience}+ years experience</p>

                                                    <div className="site-doctor-card-rating-patients">
                                                        <div className="site-doctor-card-rating">
                                                            <Star className="site-doctor-card-rating-star" fill="currentColor" />
                                                            <span className="site-doctor-card-rating-text">{doctor.rating || 4.5}</span>
                                                            <span className="site-doctor-card-rating-count">(324)</span>
                                                        </div>

                                                        <p className="site-doctor-card-patients">980 + patients</p>
                                                    </div>
                                                </div>

                                                <div className="site-doctor-card-details">

                                                    <div className="site-doctor-card-detail-item">
                                                        <MapPin className="site-doctor-card-detail-icon" />
                                                        <span>{doctor.hospital}</span>
                                                    </div>
                                                    <div className="site-doctor-card-detail-item">
                                                        <Clock className="site-doctor-card-detail-icon" />
                                                        <span>
                                                            {Array.isArray(doctor.availability)
                                                                ? doctor.availability.map(a => a.day).join(", ")
                                                                : "Not Available"}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="site-doctor-card-footer">
                                                    <div className="site-doctor-card-price">${doctor.fee}</div>
                                                    <button className="site-doctor-card-book-btn" onClick={() => handleBook(doctor)}>
                                                        <Calendar className="site-doctor-card-book-icon" />
                                                        Book
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p style={{ textAlign: "center", width: "100%" }}>
                                        No doctors found
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default Doctor;
