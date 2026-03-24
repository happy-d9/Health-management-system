import { Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'
import { FiActivity } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="site-footer bg-card border-t border-border">
      <div className="container">
        <div className="site-footer-main">
          <div className="site-footer-row d-flex flex-wrap row">
            <div className="site-footer-col col-lg-3 col-md-6 col-sm-12">
              <Link to="/" className="logo navbar-brand d-flex align-items-center gap-2 me-0">
                <div className="logo-box">
                  <FiActivity className="footer-icons" />
                </div>
                <span className="fw-bold fs-4 text-dark">
                  Health<span className="text-gradient">Queue</span>
                </span>
              </Link>
              <p className="text-sm text-muted-foreground">
                Smart healthcare appointment and queue management system for modern clinics.
              </p>
            </div>

            <div className="site-footer-col col-lg-3 col-md-6 col-sm-12">
              <h4 className="font-semibold ">Quick Links</h4>
              <ul className="site-footer-list">
                <li><Link to="/appointments" className="hover:text-primary transition-colors">Book Appointment</Link></li>
                <li><Link to="/queue" className="hover:text-primary transition-colors">Live Queue</Link></li>
                <li><Link to="/doctor" className="hover:text-primary transition-colors">Doctor Panel</Link></li>
                <li><Link to="/admin" className="hover:text-primary transition-colors">Admin Analytics</Link></li>
              </ul>
            </div>

            <div className="site-footer-col col-lg-3 col-md-6 col-sm-12">
              <h4 className="font-semibold ">Services</h4>
              <ul className="site-footer-list">
                <li>General Consultation</li>
                <li>Specialist Appointments</li>
                <li>Lab Reports</li>
                <li>E-Prescriptions</li>
              </ul>
            </div>

            <div className="site-footer-col col-last col-lg-3 col-md-6 col-sm-12">
              <h4 className="font-semibold ">Contact</h4>
              <ul className="site-footer-list">
                <li className="d-flex items-center gap-2">
                  <Phone className="footer-icon" />
                  <a href="tel:+15551234567" className="hover:text-primary">
                    +1 (555) 123-4567
                  </a>
                </li>

                <li className="d-flex items-center gap-2">
                  <Mail className="footer-icon" />
                  <a href="mailto:support@healthqueue.com" className="hover:text-primary">
                    support@healthqueue.com
                  </a>
                </li>

                <li className="d-flex items-center gap-2">
                  <MapPin className="footer-icon" />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=123+Medical+Center+Drive+Healthcare+City+HC+12345"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    123 Medical Center Drive Healthcare City, HC 12345
                  </a>
                </li>

              </ul>
            </div>
          </div>

          <div className="site-footer-bottom">
            <p>© {new Date().getFullYear()} HealthQueue. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
