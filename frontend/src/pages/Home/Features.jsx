import { FaRegFileAlt } from "react-icons/fa";
import { LuBell, LuChartColumn, LuStethoscope, LuUsers } from "react-icons/lu";
import { MdOutlineCalendarToday } from "react-icons/md";

const Features = () => {
    return (
        <section className="site-features-main-wrap">
            <div className="container">
                <div className="site-features-main">
                    <div className="site-common-heading">
                        <h2 className="site-heading">
                            Everything You Need for <span className="gradient-text">Better Healthcare</span>
                        </h2>

                        <p className="site-description">
                            A comprehensive solution that streamlines the entire patient journey from booking to consultation.
                        </p>
                    </div>
                    <div className="site-features-main-row row">
                        <div className="site-feature-col col-lg-4 col-md-6 col-sm-6">
                            <div className="site-feature-main-col-inner">
                                <div className="site-features-main-icon icon-dark-green">
                                    <MdOutlineCalendarToday className='site-icon icon-dark-green-feature' />
                                </div>
                                <div className="site-features-detail">
                                    <h3 className="site-feature-heading">
                                        Smart Scheduling
                                    </h3>
                                    <p>Book appointments based on doctor availability with smart time slot suggestions.</p>
                                </div>
                            </div>
                        </div>
                        <div className="site-feature-col col-lg-4 col-md-6 col-sm-6">
                            <div className="site-feature-main-col-inner">
                                <div className="site-features-main-icon icon-green">
                                    <LuUsers className='site-icon icon-green-feature' />
                                </div>
                                <div className="site-features-detail">
                                    <h3 className="site-feature-heading">
                                        Live Queue Tracking
                                    </h3>
                                    <p>Real-time updates on your queue position and estimated wait time.</p>
                                </div>
                            </div>
                        </div>
                        <div className="site-feature-col col-lg-4 col-md-6 col-sm-6">
                            <div className="site-feature-main-col-inner">
                                <div className="site-features-main-icon icon-blue">
                                    <FaRegFileAlt className="site-icon icon-blue-feature"/>    
                                </div>
                                <div className="site-features-detail">
                                    <h3 className="site-feature-heading">
                                        Digital Reports
                                    </h3>
                                    <p>Access lab reports, prescriptions, and medical history anytime, anywhere.</p>
                                </div>
                            </div>
                        </div>
                        <div className="site-feature-col col-lg-4 col-md-6 col-sm-6">
                            <div className="site-feature-main-col-inner">
                                <div className="site-features-main-icon icon-red">
                                    <LuStethoscope className='site-icon icon-red-feature' />
                                </div>
                                <div className="site-features-detail">
                                    <h3 className="site-feature-heading">
                                        Doctor Portal
                                    </h3>
                                    <p>Dedicated dashboard for doctors to manage patients and appointments.</p>
                                </div>
                            </div>
                        </div>
                        <div className="site-feature-col col-lg-4 col-md-6 col-sm-6">
                            <div className="site-feature-main-col-inner">
                                <div className="site-features-main-icon icon-yellow">
                                    <LuBell className='site-icon icon-yellow-feature'/>
                                </div>
                                <div className="site-features-detail">
                                    <h3 className="site-feature-heading">
                                        Smart Notifications
                                    </h3>
                                    <p>Get timely reminders for appointments and queue updates via SMS/Email.</p>
                                </div>
                            </div>
                        </div>
                        <div className="site-feature-col col-lg-4 col-md-6 col-sm-6">
                            <div className="site-feature-main-col-inner">
                                <div className="site-features-main-icon icon-dark-green">
                                    <LuChartColumn className='site-icon icon-dark-green-feature'/>
                                </div>
                                <div className="site-features-detail">
                                    <h3 className="site-feature-heading">
                                        Analytics Dashboard
                                    </h3>
                                    <p>Comprehensive analytics for clinic administrators to optimize operations.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Features;
