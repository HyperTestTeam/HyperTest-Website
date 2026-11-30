import { Link } from "react-router-dom";
import "./About Us.css";
import {
  BrainCircuit,
  Users,
  Rocket,
  Target
} from "lucide-react";



function About() {
  return (
    <div className="about-page">
      <main>

        {/* ABOUT HERO */}
        <section className="about-hero">
          <div className="about-hero-content">

            <h1>
              Driven by Innovation.
              <br />
              Built for Business Growth.
            </h1>

            <p>
              Discover how HyperTestInc combines technology,
              digital innovation, and business expertise to help
              organizations solve challenges, embrace opportunities,
              and build a smarter future.
            </p>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="about-section" id="who-we-are">
          <div className="about-wrap about-grid">

            <div className="about-photo">
              <img
                src="contact.png"
                alt="Team working together"
              />

              <div className="photo-tag">
                <b>Think smarter.</b>
                Build for what comes next.
              </div>
            </div>

            <div className="about-copy">
              <span className="about-eyebrow">WHO WE ARE</span>

              <h2>
                Transforming Businesses in the Digital Age.
              </h2>

              <p>
                HypertestInc brings together technology, digital innovation
                and business thinking to help organizations address
                challenges and pursue new opportunities.
              </p>

              <p>
                Our work spans AI solutions, eCommerce platforms, business
                consulting and resource management solutions—helping teams
                work smarter and build for sustainable growth.
              </p>

              <div className="about-points">

                <div className="about-point">
                  <span className="check">✓</span>
                  Innovation-led thinking
                </div>

                <div className="about-point">
                  <span className="check">✓</span>
                  Business-focused solutions
                </div>

                <div className="about-point">
                  <span className="check">✓</span>
                  Scalable technology
                </div>

                <div className="about-point">
                  <span className="check">✓</span>
                  Practical collaboration
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* OUR DIRECTION */}
        <section className="about-section about-direction" id="our-direction">
          <div className="about-wrap">

            <div className="about-section-head">
              <span className="about-eyebrow">OUR DIRECTION</span>

              <h2>
                Driven by Purpose. Focused on Progress.
              </h2>

              <p>
                A clear direction for the way we think, build and work
                with businesses.
              </p>
            </div>

            <div className="vm-grid">

              <article className="vm-card">
                <div className="vm-icon">◎</div>

                <h3>Our Vision</h3>

                <p>
                  To contribute to a future where businesses use technology
                  and innovation to unlock meaningful opportunities and
                  sustainable growth.
                </p>
                <Link to="/vision" className="vm-explore">
                  Explore Our Vision →
                </Link>
              </article>

              <article className="vm-card">
                <div className="vm-icon">↗</div>

                <h3>Our Mission</h3>

                <p>
                  To help organizations address business challenges through
                  thoughtful digital solutions, practical expertise and
                  collaborative execution.
                </p>
                <Link to="/mission" className="vm-explore">
                  Explore Our Mission →
                </Link>
              </article>

            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="about-why" id="why">

          <div className="about-why-container">

            {/* LEFT CONTENT */}
            <div className="about-why-heading">

              <span className="about-why-label">
                WHY CHOOSE US
              </span>

              <div className="about-why-line"></div>

              <h2>
                We support your local or
                international growth.
              </h2>

              <a
                className="about-why-button"
                href="/#contact"
              >
                LET'S TALK
              </a>

            </div>

            {/* RIGHT FEATURE CARDS */}
            <div className="about-why-grid">

              {/* CARD 1 - AI INNOVATION */}
              <article className="about-why-card dark-card">

                <div className="about-why-icon">
                  <BrainCircuit />
                </div>

                <h3>
                  Empowering Businesses with Intelligent Innovation
                </h3>

                <p>
                  We deliver AI-powered technologies and digital strategies
                  designed to help businesses grow, automate, and stay ahead
                  in a competitive market.
                </p>

              </article>

              {/* CARD 2 - EXPERTISE */}
              <article className="about-why-card light-card">

                <div className="about-why-icon">
                  <Users />
                </div>

                <h3>
                  Expertise That Delivers Results
                </h3>

                <p>
                  Our experienced professionals combine technology,
                  innovation, and business intelligence to create scalable
                  and impactful solutions.
                </p>

              </article>

              {/* CARD 3 - FUTURE READY */}
              <article className="about-why-card light-card">

                <div className="about-why-icon">
                  <Rocket />
                </div>

                <h3>
                  Innovative & Future-Ready Solutions
                </h3>

                <p>
                  We focus on modern technologies and smart digital
                  transformation strategies that prepare businesses
                  for the future.
                </p>

              </article>

              {/* CARD 4 - RESULTS */}
              <article className="about-why-card dark-card">

                <div className="about-why-icon">
                  <Target />
                </div>

                <h3>
                  Results-Driven Approach
                </h3>

                <p>
                  Every solution we provide is focused on improving
                  efficiency, productivity, customer experience, and
                  measurable business growth.
                </p>

              </article>

            </div>
          </div>
        </section>

      </main>

    </div>
  );
}

export default About;