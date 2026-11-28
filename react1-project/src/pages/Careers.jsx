
import { Link, useNavigate } from "react-router-dom";
import "./Careers.css";
import "../App.css";

function Careers() {
  const navigate = useNavigate();

  const careerSections = [
    {
      title: "Internships",
      image: "internship.jpg",
      description:
        "Gain practical experience, work on projects and develop industry-ready skills.",
      button: "Apply Internships",
    },
    {
      title: "Training",
      image: "Training.jpg",
      description:
        "Improve your technical knowledge through practical learning and guided training.",
      button: "Apply Training",
    },
    {
      title: "Placements",
      image: "Placements.jpg",
      description:
        "Prepare for interviews, develop professional skills and explore career opportunities.",
      button: "Apply Placements",
    },
    {
      title: "Career Progression",
      image: "Employment.jpg",
      description:
        "Explore career growth opportunities, advance your skills and take the next step in your professional journey.",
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

          {careerSections.map((item, index) => (

            <article className="career-card" key={item.title}>

              <img src={item.image} alt={item.title} />

              <div className="career-card-content">

                <span>
                  0{index + 1}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                {/* APPLY BUTTON */}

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

    </div>
  );
}

export default Careers;
