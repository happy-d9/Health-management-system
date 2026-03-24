import React, { useEffect } from 'react'
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FiActivity } from 'react-icons/fi';
import { FaBars } from 'react-icons/fa6';
import { isPatient, logoutUser } from '../utils/auth';
import API from '../service/api';

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/doctors", label: "Doctors" },
];

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileImage, setProfileImage] = useState(null);
    const location = useLocation();
    // Profile Image 
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                if (isPatient()) {
                    const res = await API.get("/patients/profile");
                    setProfileImage(res.data?.profileImage);
                }
            } catch (err) {
                console.error("Profile fetch error", err);
            }
        };
        fetchProfile();
    }, []);

    return (
        <header>
            < div className="site-header fixed-top">
                <div className="container">
                    <div className="site-header-main">
                        <Link to="/" className="logo navbar-brand d-flex align-items-center gap-2 me-0">
                            <div className="logo-box">
                                <FiActivity className="header-icons" />
                            </div>
                            <span className="fw-bold fs-4 text-dark">
                                Health<span className="gradient-text">Queue</span>
                            </span>
                        </Link>
                        <nav className="navbar navbar-expand-lg site-navbar">
                            <button
                                className="navbar-toggler"
                                type="button"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                <span className="navbar-toggler-icon">
                                    <FaBars className='navbar-toggle' />
                                </span>
                            </button>
                            <div
                                id="headerNav"
                                className={`navbar-collapse collapse ${mobileMenuOpen ? "show" : ""}`}
                            >
                                <ul className="navbar-nav ms-auto mb-2 mb-md-0">
                                    {navLinks.map((link) => {
                                        const isActive = location.pathname === link.href;
                                        return (
                                            <li className="nav-item" key={link.href}>
                                                <Link
                                                    className={"nav-link px-3 py-2 " + (isActive ? "active-nav" : "")}
                                                    to={link.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    {link.label}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </nav>
                        <div className="site-header-right-btns d-flex align-items-center">
                            {isPatient() ? (
                                <>
                                    <div className="site-header-profile">
                                        <img
                                            src={
                                                profileImage
                                                    ? `http://localhost:5000/uploads/patients/${profileImage}`
                                                    : "/default-user.png"
                                            }
                                            alt="profile"
                                        />
                                    </div>
                                    <button
                                        className="btn common-btn"
                                        onClick={() => {
                                            logoutUser();
                                            setMobileMenuOpen(false);
                                        }}
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="btn common-btn border-btn mt-md-0"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        to="/register"
                                        className="btn common-btn mt-md-0"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div >
        </header>
    );
}

export default Header
