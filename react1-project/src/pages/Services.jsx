import { useState } from "react";
import { Link } from "react-router-dom";
import "./Services.css";
import "../App.css";

const services = [
  {
    title: "AI Solutions & Digital Innovation",
    image: "aisolutions.jpg",
    description:
      "We provide cutting-edge AI and digital solutions designed to automate processes, improve decision-making, and accelerate business growth.",
    points: [
      "AI Tools Integration",
      "Business Automation",
      "Machine Learning Solutions",
      "Workflow Optimization",
      "Data-Driven Insights",
    ],
  },
  {
    title: "E-Commerce Solutions",
    image: "image2.png",
    description:
      "We develop scalable and user-friendly eCommerce platforms that help businesses strengthen their online presence and increase sales.",
    points: [
      "Custom eCommerce Development",
      "Marketplace Solutions",
      "Online Store Management",
      "Payment Integration",
      "Customer Experience Optimization",
    ],
  },
  {
    title: "Business Consulting",
    image: "business.jpg",
    description:
      "Our consulting services help organizations identify opportunities, solve challenges, and implement effective business strategies.",
    points: [
      "Digital Transformation Consulting",
      "Technology Consulting",
      "Business Process Improvement",
      "Strategic Planning",
      "Growth Solutions",
    ],
  },
  {
    title: "Resource Management Solutions",
    image: "image3.png",
    description:
      "We help job seekers discover career opportunities and connect with organizations looking for skilled professionals.",
    points: [
      "Job Opportunities",
      "Career Guidance",
      "Talent Matching",
      "Candidate Sourcing",
      "Placement Support",
    ],
  },
];

function Services() {
  const [activeCard, setActiveCard] = useState(null);

  const toggleCard = (index) => {
    setActiveCard((current) => (current === index ? null : index));
  };

  return (
    <div className="services-page">

      {/* HERO SECTION */}
      <section className="services-hero">

        <h1>
          Smart Solutions For Modern Businesses
        </h1>

        <p>
          HyperTest delivers intelligent technology solutions,
          AI-powered systems, and innovative business strategies
          that help organizations achieve measurable results
          and work smarter.
        </p>

      </section>

      {/* MAIN SERVICES SECTION */}
      <section className="services-main">

        <div className="services-box">

          {/* SERVICES GRID */}
          <div className="services-grid">

            {services.map((service, index) => (

              <article
                className={`service-card${activeCard === index ? " is-active" : ""}`}
                key={index}
                tabIndex="0"
                role="button"
                aria-expanded={activeCard === index}
                aria-label={`${service.title} - ${activeCard === index ? "Hide" : "Show"} details`}
                onClick={() => toggleCard(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleCard(index);
                  }
                }}
              >

                <img src={service.image} alt={service.title} />

                <div className="service-card-shade" aria-hidden="true" />

                <div className="service-teaser">
                  <span className="service-index">0{index + 1} / 04</span>
                  <span className="service-discover">EXPLORE SERVICE <span>↗</span></span>
                </div>

                <div className="service-content">
                  <span className="service-eyebrow">HYPERTEST / {["INTELLIGENCE","COMMERCE","STRATEGY","PEOPLE"][index]}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>

              </article>

            ))}

          </div>

        </div>

        {/* TALK TO US BUTTON */}
        <div className="services-footer">

          <Link to="/careers" className="services-contact-button">

            TALK TO US
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Services;