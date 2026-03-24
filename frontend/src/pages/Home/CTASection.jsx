import { FaArrowRight } from "react-icons/fa"
import { IoCallOutline } from "react-icons/io5"

const CTASection = () => {
    return (
        <section className="site-cta-main-wrap">
            <div className="container">
                <div className="site-cta-main">
                    <div className="site-common-heading">
                        <h2 className="site-heading">
                            Ready to Transform Your Healthcare Experience?
                        </h2>
                        <p className="site-description">
                            Join thousands of patients who have simplified their healthcare journey with HealthQueue. Book your first appointment today.
                        </p>
                    </div>
                    <div className="site-cta-btns">
                        <a href="/appointment" className="common-btn">Get Started Free <FaArrowRight className='site-arrow-icon' /></a>
                        <a href="#queue" className="common-btn outline-btn"><IoCallOutline className="site-call-icon"/>Contact Us</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CTASection
