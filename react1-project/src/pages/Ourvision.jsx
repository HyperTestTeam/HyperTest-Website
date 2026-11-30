import React from "react";
import { Link } from "react-router-dom";
import "./Ourvision.css";

export default function OurVision() {
  return (
    <div className="vision-mission-page">
      <section className="vm-hero vision-hero">
        <h1>Building a Future Beyond Possibilities</h1>
        <p>
          Inspiring businesses to embrace innovation,
          evolve through technology and create a future
          filled with limitless opportunities.
        </p>
      </section>

      <section className="vm-detail">
        <h2>Envisioning Tomorrow. Innovating Today.</h2>

        <div className="vision-detail-content">
          <div className="vision-text">
            <p>
              At HyperTest Inc, we envision a future where
              technology and innovation empower businesses
              to achieve their full potential. We aspire to
              be a trusted partner in digital transformation,
              helping organizations adapt, grow and succeed
              in an ever-changing business landscape.
            </p>

            <p>
              Our vision is to create a world where innovative
              digital solutions simplify business processes,
              encourage creativity and unlock new possibilities
              for organizations across industries.
            </p>

            <p>
              By embracing emerging technologies, fostering
              collaboration and continuously evolving, we aim
              to contribute to a smarter, more connected and
              sustainable future.
            </p>
          </div>

          <div className="vision-image">
            <img src="/vision.png" alt="Our Vision" />
          </div>
        </div>

        {/* BUTTON WRAPPER */}
        <div className="vm-button-group">
          <Link to="/" className="vm-back-link">
            ← Back to Home
          </Link>

          <Link to="/mission" className="vm-next-link">
            Our Mission →
          </Link>
        </div>

      </section>
    </div>
  );
}
