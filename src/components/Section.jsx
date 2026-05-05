import "../styles/Section.css";
import aboutImg from "../assets/team.jpg";

import {
  FaShieldAlt,
  FaGlobe,
  FaClock,
  FaUsers,
  FaCheckCircle,
  FaBriefcase
} from "react-icons/fa";

function Section() {
  return (
    <>
      {/* ABOUT */}
      <section id="about" className="section premium-section" data-aos="fade-right">
        <div className="premium-grid">

          <div className="about-text">
            <h2>About MyTourInsurance</h2>
            <p className="highlight">Travel with confidence. We protect your journey.</p>

            <p>
              MyTourInsurance delivers reliable travel protection for modern travelers.
              From medical emergencies to trip disruptions—we’ve got you covered.
            </p>

            <p>
              Our mission is to make travel stress-free with fast claims,
              transparent policies, and 24/7 support.
            </p>
          </div>

          <div className="about-image">
            <img src={aboutImg} alt="team" />
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section premium-section light-bg" data-aos="fade-up">
        <h2>Our Services</h2>
        <p className="subtitle">Complete protection for every journey</p>

        <div className="premium-cards">

          <div className="premium-card">
            <FaShieldAlt className="icon" />
            <h3>Comprehensive Coverage</h3>
            <p>Medical, cancellations, baggage & more.</p>
          </div>

          <div className="premium-card">
            <FaGlobe className="icon" />
            <h3>Global Protection</h3>
            <p>Coverage across 100+ countries worldwide.</p>
          </div>

          <div className="premium-card">
            <FaClock className="icon" />
            <h3>24/7 Support</h3>
            <p>Instant help anytime, anywhere.</p>
          </div>

        </div>
      </section>

      {/* WHY US */}
      <section className="section premium-section" data-aos="zoom-in">
        <h2>Why Choose Us</h2>

        <div className="premium-cards">

          <div className="premium-card">
            <FaUsers className="icon" />
            <h3>Trusted</h3>
            <p>Thousands of happy travelers worldwide.</p>
          </div>

          <div className="premium-card">
            <FaCheckCircle className="icon" />
            <h3>Transparent</h3>
            <p>No hidden policies, simple & clear.</p>
          </div>

          <div className="premium-card">
            <FaShieldAlt className="icon" />
            <h3>Secure</h3>
            <p>Your safety is always our priority.</p>
          </div>

        </div>
      </section>

      {/* CAREERS */}
      <section id="careers" className="section premium-section light-bg" data-aos="fade-left">
        <h2>Careers</h2>
        <p className="subtitle">Grow with a company that values people</p>

        <div className="premium-cards">

          <div className="premium-card">
            <FaBriefcase className="icon" />
            <h3>We’re Hiring</h3>
            <p>Join our growing team of innovators.</p>
          </div>

          <div className="premium-card">
            <FaUsers className="icon" />
            <h3>Friendly Culture</h3>
            <p>Positive, collaborative workplace.</p>
          </div>

          <div className="premium-card">
            <FaCheckCircle className="icon" />
            <h3>Fair Hiring</h3>
            <p>Transparent and equal opportunities.</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section premium-section" data-aos="fade-up">
        <h2>Contact Us</h2>
        <p className="subtitle">We’re here for you anytime</p>

        <div className="contact-wrapper">

          <div className="contact-card">
            <h3>Get in Touch</h3>
            <p><b>Name:</b> Mansi Singanjude</p>
            <p><b>Email:</b> mansisinganjude@gmail.com</p>
            <p><b>Phone:</b> 8080258851</p>
            <p><b>Location:</b> Pune, India</p>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button>Send Message</button>
          </form>

        </div>
      </section>
    </>
  );
}

export default Section;