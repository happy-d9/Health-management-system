import { Clock } from 'react-bootstrap-icons';
import { FaArrowRight } from 'react-icons/fa6';
import { FiShield } from 'react-icons/fi';
import { MdOutlineCalendarToday } from 'react-icons/md';

const Hero = () => {
  return (
    <section className="site-hero-section">
      <div className="container">
        <div className="site-hero-main">
          <div className="site-hero-main-left-col">
            <div className="site-hero-content">
              <div className="site-hero-tag">
                <span className="dot"></span>
                <p>Live Queue Tracking Available</p>
              </div>

              <h1 className="site-heading">
                Smart Healthcare <span className="gradient-text">Appointments </span>
                Made Simple
              </h1>

              <p className="site-description">
                Book doctor appointments, track your queue position in real-time, and
                access your medical records — all in one place.
              </p>

              <div className="site-hero-buttons">
                <a href="/appointment" className="common-btn">Book Appointment <FaArrowRight className='site-arrow-icon' /></a>
                <a href="#queue" className="outline-btn">View Live Queue</a>
              </div>

              <div className="site-hero-stats">
                <div className="stat-box">
                  <h3>500+</h3>
                  <p>Doctors</p>
                </div>
                <div className="stat-box">
                  <h3>50K+</h3>
                  <p>Patients</p>
                </div>
                <div className="stat-box">
                  <h3>98%</h3>
                  <p>Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
          <div className="site-hero-main-right-col">
            <div className="site-hero-features">
              <div className="site-hero-features-col">
                <div className="site-feature-card">
                  <div className="site-feature-icon icon-dark-green">
                    <MdOutlineCalendarToday className='site-icon icon-dark-green-feature' />
                  </div>
                  <div className="site-feature-info">
                    <h4>Easy Scheduling</h4>
                    <p>Book appointments effortlessly with any doctor.</p>
                  </div>
                </div>
              </div>
              <div className="site-hero-features-col">
                <div className="site-feature-card">
                  <div className="site-feature-icon icon-green">
                    <Clock className='site-icon icon-green-feature' />
                  </div>
                  <div className="site-feature-info">
                    <h4>Real-time Queue</h4>
                    <p>Track your queue position live without waiting.</p>
                  </div>
                </div>
              </div>
              <div className="site-hero-features-col">
                <div className="site-feature-card">
                  <div className="site-feature-icon icon-red">
                    <FiShield className='site-icon icon-red-feature' />
                  </div>
                  <div className="site-feature-info">
                    <h4>Secure Records</h4>
                    <p>Access your medical history and prescriptions safely.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  )
}

export default Hero;
