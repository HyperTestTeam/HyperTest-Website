import React from "react";
import { Link } from "react-router-dom";
import "./Ourmission.css";

export default function OurMission() {
  return (
    <div className="vision-mission-page">
      <section className="vm-hero mission-hero">
        <h1>Purpose That Powers Progress</h1>
        <p>
          Transforming business challenges into meaningful
          opportunities through technology, innovation and
          forward-thinking digital solutions.
        </p>
      </section>

      <section className="vm-detail">
        <h2>Driving Innovation. Delivering Impact.</h2>

        <div className="mission-detail-content">
          <div className="mission-text">
            <p>
              At HyperTest Inc, our mission is to empower
              businesses with innovative technology, strategic
              expertise and dependable digital solutions that
              create lasting value. We believe technology should
              simplify challenges, unlock opportunities and
              support sustainable business growth.
            </p>

            <p>
              Through collaboration, continuous learning and a
              commitment to excellence, we strive to deliver
              solutions that align with our clients' goals,
              strengthen their capabilities and help them adapt
              confidently to an evolving digital world.
            </p>

            <p>
              We aim to build meaningful partnerships, encourage
              innovation and turn ideas into practical solutions
              that make a difference.
            </p>
          </div>

          <div className="mission-image">
            <img src="/mission.jpg" alt="Our Mission" />
          </div>
        </div>

        <Link to="/" className="vm-back-link">
          ← Back to Home
        </Link>

        <Link to="/vision" className="vm-next-link">
          Our Vision →
        </Link>
      </section>
    </div>
  );
}