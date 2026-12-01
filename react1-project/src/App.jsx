import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Footer from "./Components/Footer";
import About from "./pages/About Us";
import Careers from "./pages/Careers";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Apply from "./pages/Apply";
import Chatbot from "./chatbot";
import OurVision from "./pages/Ourvision";
import OurMission from "./pages/Ourmission";

import "./App.css";

/* =====================================
   HERO SLIDESHOW IMAGES
===================================== */

const slides = [
  "/slide1.jpg",
  "/slide2.jpg",
  "/slide3.jpg",
  "/slide4.jpg",
];

/* =====================================
   SCROLL TO TOP
===================================== */

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return null;
}

/* =====================================
   COMMON NAVBAR
===================================== */


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Freeze background scrolling when the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return undefined;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;

    const previousBody = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    const previousHtmlOverflow = html.style.overflow;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const stopBackgroundScroll = (event) => {
      const menu = document.querySelector(".topbar .navlinks.open");

      if (menu && menu.contains(event.target)) return;

      event.preventDefault();
    };

    document.addEventListener("touchmove", stopBackgroundScroll, {
      passive: false,
    });

    document.addEventListener("wheel", stopBackgroundScroll, {
      passive: false,
    });

    return () => {
      document.removeEventListener("touchmove", stopBackgroundScroll);
      document.removeEventListener("wheel", stopBackgroundScroll);

      body.style.position = previousBody.position;
      body.style.top = previousBody.top;
      body.style.left = previousBody.left;
      body.style.right = previousBody.right;
      body.style.width = previousBody.width;
      body.style.overflow = previousBody.overflow;

      html.style.overflow = previousHtmlOverflow;

      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  return (
    <header className={`topbar ${menuOpen ? "menu-is-open" : ""}`}>
      <div className="nav">

        {/* LOGO */}
        <Link className="brand" to="/" onClick={closeMenu}>
          <img src="/HyperTest_logo.png" alt="HyperTest Inc" />
        </Link>

        {/* NAVIGATION LINKS */}
        <nav className={`navlinks ${menuOpen ? "open" : ""}`}>

          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About Us
          </Link>

          <Link to="/services" onClick={closeMenu}>
            Services
          </Link>

          <Link to="/careers" onClick={closeMenu}>
            Careers
          </Link>

          <Link
            className="mobile-contact-link"
            to="/contact"
            onClick={closeMenu}
          >
            Contact Us ↗
          </Link>

        </nav>

        {/* MOBILE MENU */}
        <button
          className="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>
    </header>
  );
}


/* =====================================
   HOME PAGE
===================================== */

function Home() {

  const [currentSlide, setCurrentSlide] = useState(0);

  /* PRELOAD SLIDES */

  useEffect(() => {
    slides.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  /* AUTOMATIC SLIDESHOW */

  useEffect(() => {
    const slideInterval = window.setInterval(() => {
      setCurrentSlide((previousSlide) =>
        (previousSlide + 1) % slides.length
      );
    }, 5000);

    return () => window.clearInterval(slideInterval);
  }, []);

  /* NEXT SLIDE */

  const nextSlide = () => {
    setCurrentSlide((previousSlide) =>
      (previousSlide + 1) % slides.length
    );
  };

  /* PREVIOUS SLIDE */

  const previousSlide = () => {
    setCurrentSlide((previousSlide) =>
      (previousSlide - 1 + slides.length) % slides.length
    );
  };

  /* SELECT SLIDE */

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <main>

        {/* =====================================
             HERO SLIDESHOW
        ===================================== */}

        <section className="hero" id="home">

          <div className="hero-slides">

            {slides.map((slide, index) => (
              <div
                key={index}
                className={`hero-slide ${
                  currentSlide === index ? "active" : ""
                }`}
                style={{
                  backgroundImage: `url(${slide})`,
                }}
              />
            ))}

          </div>

          <div className="hero-overlay"></div>

          <div className="wrap hero-grid">

            <div className="hero-content">

              <span className="eyebrow hero-badge">
                <i /> TECHNOLOGY • INNOVATION • GROWTH
              </span>

              <h1 className="hero-title">
                <span>Smarter Technology.</span>
                <span><em>Stronger</em> Businesses.</span>
              </h1>

              <p className="hero-copy">
                We bring AI, digital solutions and business expertise together
                to help organizations move forward with confidence.
              </p>

              <div className="hero-actions">

                <Link className="btn btn-primary" to="/services">
                  Explore Our Services ↗
                </Link>

                <Link className="btn btn-outline" to="/contact">
                  Let's Talk
                </Link>

              </div>


            </div>

          </div>

          {/* PREVIOUS SLIDE */}

          <button
            className="hero-arrow hero-prev"
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            &#10094;
          </button>

          {/* NEXT SLIDE */}

          <button
            className="hero-arrow hero-next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            &#10095;
          </button>

          {/* SLIDE DOTS */}

          <div className="hero-dots">

            {slides.map((slide, index) => (
              <button
                key={slide}
                className={`hero-dot ${
                  currentSlide === index ? "active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  currentSlide === index ? "true" : undefined
                }
              />
            ))}

          </div>

          {/* SCROLL */}

          <div className="hero-bottom">
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>

        </section>

        {/* =====================================
             ABOUT PREVIEW
        ===================================== */}

        <section className="section" id="about">

          <div className="wrap about-grid">

            <div className="about-photo">

              <img
                src="hypertest1.jpg"
                alt="Team working together"
              />

              <div className="photo-tag">
                <b>Think smarter.</b>
                Build for what comes next.
              </div>

            </div>

            <div className="about-copy">

              <span className="eyebrow">WHO WE ARE</span>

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

              <Link className="btn btn-primary" to="/about">
                Discover More About Us ↗
              </Link>

            </div>

          </div>

        </section>

        {/* =====================================
             SERVICES
===================================== */}

        <section className="section services" id="services">

          <div className="wrap">

            <div className="section-head">

              <span className="eyebrow">WHAT WE DO</span>

              <h2>
                Smart Solutions for Modern Businesses
              </h2>

              <p>
                Explore our four service areas designed to help organizations
                innovate, optimize operations and grow.
              </p>

            </div>

            <div className="service-grid">

              <article className="service-card">

                <img
                  className="service-card-image"
                  src="/image1.png"
                  alt="AI and digital innovation"
                />

                <div className="service-icon">✳</div>

                <h3>AI Solutions &amp; Digital Innovation</h3>

                <p>
                  AI-powered technologies that help automate processes,
                  improve decisions and support business growth.
                </p>

                <Link to="/services">Explore service ↗</Link>

              </article>

              <article className="service-card">

                <img
                  className="service-card-image"
                  src="/image2.png"
                  alt="eCommerce solutions"
                />

                <div className="service-icon">▣</div>

                <h3>eCommerce Solutions</h3>

                <p>
                  Scalable, user-friendly online commerce experiences
                  that strengthen digital presence and customer journeys.
                </p>

                <Link to="/services">Explore service ↗</Link>

              </article>

              <article className="service-card">

                <img
                  className="service-card-image"
                  src="/image3.png"
                  alt="Business consulting"
                />

                <div className="service-icon">◇</div>

                <h3>Business Consulting</h3>

                <p>
                  Strategic guidance to identify opportunities, solve
                  challenges and improve business processes.
                </p>

                <Link to="/services">Explore service ↗</Link>

              </article>

              <article className="service-card">

                <img
                  className="service-card-image"
                  src="/services.jpg"
                  alt="Resource management"
                />

                <div className="service-icon">⇄</div>

                <h3>Resource Management Solutions</h3>

                <p>
                  Smarter resource planning and streamlined processes
                  to support workforce and operational efficiency.
                </p>

                <Link to="/services">Explore service ↗</Link>

              </article>

            </div>

          </div>

        </section>



        {/* =====================================
             PROCESS
===================================== */}

        <section className="section process" id="process">

          <div className="wrap">

            <div className="section-head">

              <span className="eyebrow">HOW IT WORKS</span>

              <h2>From Business Challenge to Better Outcomes</h2>

              <p>
                A simple four-step approach to understanding needs
                and delivering solutions.
              </p>

            </div>

            <div className="steps">

              {[
                [
                  "01",
                  "Discover",
                  "Understand business needs, goals, challenges and opportunities."
                ],
                [
                  "02",
                  "Design",
                  "Shape a practical solution around requirements and priorities."
                ],
                [
                  "03",
                  "Implement",
                  "Put the solution into action, integrate and optimize workflows."
                ],
                [
                  "04",
                  "Scale",
                  "Refine and evolve the approach as business needs grow."
                ]
              ].map(([number, title, description]) => (

                <article className="step" key={number}>

                  <div className="step-num">{number}</div>

                  <h3>{title}</h3>

                  <p>{description}</p>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* =====================================
             WHY CHOOSE US
===================================== */}

        <section className="section" id="why">

          <div className="wrap why-grid">

            <div>

              <span className="eyebrow">WHY CHOOSE US</span>

              <h2>Technology With Your Business Goals in Mind.</h2>

              <p>
                We bring together digital innovation and business-focused
                thinking to help organizations move forward with clarity.
              </p>

              <div className="why-list">

                <div className="why-item">

                  <span className="check">✓</span>

                  <div>
                    <b>Cross-functional capabilities</b>

                    <small>
                      AI, eCommerce, consulting and resource management
                      under one service portfolio.
                    </small>
                  </div>

                </div>

                <div className="why-item">

                  <span className="check">✓</span>

                  <div>
                    <b>Solutions shaped around needs</b>

                    <small>
                      Recommendations and delivery aligned with your
                      business requirements.
                    </small>
                  </div>

                </div>

                <div className="why-item">

                  <span className="check">✓</span>

                  <div>
                    <b>Focus on practical outcomes</b>

                    <small>
                      Emphasis on useful improvements, efficiency and
                      long-term growth.
                    </small>
                  </div>

                </div>

              </div>

            </div>

            <div className="why-visual">

              <div>

                <span className="eyebrow">
                  THE HYPERTESTINC APPROACH
                </span>

                <h3>We support your local or international growth.</h3>

                <p>
                  Let's explore what the right digital solution can make
                  possible for your business.
                </p>

              </div>

              <span className="proof-note">
                Technology and business solutions for progress.
              </span>

            </div>

          </div>

        </section>

        {/* =====================================
             TESTIMONIALS
===================================== */}

        <section className="section testimonials" id="testimonials">

          <div className="wrap">

            <div className="section-head">

              <span className="eyebrow">CLIENT EXPERIENCES</span>

              <h2>Trust Built Through Real Work</h2>

              <p>
                Showcase authentic customer feedback and project outcomes
                to help visitors understand the value of working with HypertestInc.
              </p>

            </div>

            <div className="quote-carousel">
              <div className="quote-track">

                <article className="quote">
                  <div className="stars">★★★★★</div>
                  <p>
                    HyperTest understood our business requirements and provided
                    practical solutions to support our goals. 🚀
                  </p>
                  <b>Verified By Rahul Sharma</b>
                  <small>Business Owner · Organization</small>
                </article>

                <article className="quote">
                  <div className="stars">★★★★★</div>
                  <p>
                    The team maintained clear communication and showed
                    commitment throughout our project. 🤝
                  </p>
                  <b>Verified By Ananya Reddy</b>
                  <small>Project Manager · Organization</small>
                </article>

                <article className="quote">
                  <div className="stars">★★★★★</div>
                  <p>
                    We appreciated their professional approach, attention
                    to detail and focus on delivering quality work. ⭐
                  </p>
                  <b>Verified By Arjun Mehta</b>
                  <small>Startup Founder · Organization</small>
                </article>

                <article className="quote">
                  <div className="stars">★★★★★</div>
                  <p>
                    HyperTest made the project process smooth with a
                    collaborative approach and helpful support. 💙
                  </p>
                  <b>Verified By Karthik Varma</b>
                  <small>Technology Consultant · Organization</small>
                </article>

                {/* Duplicate cards for continuous carousel movement */}
                <article className="quote" aria-hidden="true">
                  <div className="stars">★★★★★</div>
                  <p>HyperTest understood our business requirements and provided practical solutions to support our goals. 🚀</p>
                  <b>Verified By Sravanthi Sharma</b>
                  <small>Business Owner · Organization</small>
                </article>

                <article className="quote" aria-hidden="true">
                  <div className="stars">★★★★★</div>
                  <p>The team maintained clear communication and showed commitment throughout our project. 🤝</p>
                  <b>Verified By Nikhil Chowdary</b>
                  <small>Project Manager · Organization</small>
                </article>

                <article className="quote" aria-hidden="true">
                  <div className="stars">★★★★★</div>
                  <p>We appreciated their professional approach, attention to detail and focus on delivering quality work. ⭐</p>
                  <b>Verified By Priya Reddy</b>
                  <small>Startup Founder · Organization</small>
                </article>

                <article className="quote" aria-hidden="true">
                  <div className="stars">★★★★★</div>
                  <p>HyperTest made the project process smooth with a collaborative approach and helpful support. 💙</p>
                  <b>Verified By Sandeep Sharma</b>
                  <small>Technology Consultant · Organization</small>
                </article>

              </div>
            </div>

          </div>

        </section>

      </main>
    </>
  );
}

/* =====================================
   FOOTER
===================================== */

function FooterWrapper() {
  return <Footer />;
}

/* =====================================
   MAIN APP
===================================== */

function App() {
  return (
    <BrowserRouter>

      {/* AUTOMATIC SCROLL TO TOP */}
      <ScrollToTop />

      <Navbar />

      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* ABOUT */}
        <Route path="/about" element={<About />} />

        {/* SERVICES */}
        <Route path="/services" element={<Services />} />

        {/* CAREERS */}
        <Route path="/careers" element={<Careers />} />

        {/* CONTACT */}
        <Route path="/contact" element={<Contact />} />

        {/* OUR VISION */}
        <Route path="/vision" element={<OurVision />} />

        {/* OUR MISSION */}
        <Route path="/mission" element={<OurMission />} />

        {/* APPLICATION PAGE */}
        <Route path="/apply/:position" element={<Apply />} />

      </Routes>

      {/* FOOTER */}
      <FooterWrapper />

      {/* CHATBOT */}
      <Chatbot />

    </BrowserRouter>
  );
}

export default App;