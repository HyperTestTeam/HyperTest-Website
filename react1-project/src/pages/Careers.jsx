import { Link, useNavigate } from "react-router-dom";
import "./Careers.css";
import "../App.css";
import { useState } from "react";

function Careers() {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  const careerSections = [
    {
      title: "Internships",
      image: "internship.jpg",
      description:
        "Gain practical experience, work on projects and develop industry-ready skills. Build your confidence through hands-on learning and professional guidance.",
      button: "Apply Internships",
    },
    {
      title: "Training",
      image: "Training.jpg",
      description:
        "Improve your technical knowledge through practical learning and guided training. Strengthen your foundation with industry-relevant skills and real-world practice.",
      button: "Apply Training",
    },
    {
      title: "Placements",
      image: "Placements.jpg",
      description:
        "Prepare for interviews, develop professional skills and explore career opportunities. Get ready with resume guidance and interview preparation.",
      button: "Apply Placements",
    },
    {
      title: "Career Progression",
      image: "Employment.jpg",
      description:
        "Explore career growth opportunities, advance your skills and take the next step in your professional journey. Discover new possibilities and achieve your long-term career goals.",
      button: "Explore Opportunities",
    },
  ];

  return (
    <div className="careers-page">

      {/* HERO SECTION */}

      <section className="careers-hero">
        <span>CAREERS AT HYPERTEST INC.</span>

        <h1>Explore Our Opportunities</h1>

        <p>
          From learning and training to employment, discover opportunities
          to move forward in your career.
        </p>
      </section>

      {/* CAREER OPPORTUNITIES */}

      <section className="career-content">
        <div className="career-grid">

          {/* EXISTING CAREER CARDS */}

          {careerSections.map((item, index) => (

            <article className="career-card" key={item.title}>

              <img src={item.image} alt={item.title} />

              <div className="career-card-content">

                <span>
                  0{index + 1}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <button
                  className="career-apply-btn"
                  onClick={() =>
                    navigate(
                      `/apply/${encodeURIComponent(item.title)}`
                    )
                  }
                >
                  {item.button} ↗
                </button>

              </div>

            </article>

          ))}

          {/* NEW STAY CONNECTED CARD */}

          <article className="career-update-card">

            <div className="career-update-stars">
              ✦ &nbsp; ✧ &nbsp; ⋆ &nbsp; ✦
            </div>

            <div className="career-update-icon">
              <span>✧</span>
            </div>

            <h3>Stay Connected</h3>

            <p>
              Follow HyperTest Inc. for upcoming career opportunities,
              new openings and exciting updates. Your next opportunity
              could be just around the corner.
            </p>

            <button
              className="career-update-link"
              onClick={() => setShowPopup(true)}
            >
              Follow for Next Career Update ↗
            </button>

            <div className="career-update-decoration">
              ✦
            </div>

          </article>

        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="career-contact" id="career-contact">

        <h2>Ready to Take the Next Step?</h2>

        <p>
          Connect with our team to explore career opportunities.
        </p>

        <Link to="/contact">
          Contact Us ↗
        </Link>

      </section>

      {showPopup && (
        <div className="career-popup-overlay">
          <div className="career-popup">
            <button
              className="career-popup-close"
              onClick={() => setShowPopup(false)}
            >
              ×
            </button>

            <div className="career-popup-icon">✦</div>

            <h2>Stay Tuned!</h2>

            <p>
              Exciting career opportunities are coming soon!
              We are working on new openings and updates.
              Stay connected with HyperTest Inc. for the latest
              career announcements.
            </p>

            <span>Coming Soon</span>

            <button
              className="career-popup-btn"
              onClick={() => setShowPopup(false)}
            >
              Got it!
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Careers;