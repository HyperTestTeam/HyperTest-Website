import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="hyper-footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <img src="/HyperTest_logo.png" alt="HyperTestInc Logo" />

          <p>
            Empowering businesses with AI, digital innovation,
            technology and intelligent solutions.
          </p>

          {/* SOCIAL ICONS */}
          <div className="footer-socials">

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/company/hypertestinc-company/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 2H3.55C2.7 2 2 2.7 2 3.55v16.9c0 .85.7 1.55 1.55 1.55h16.9c.85 0 1.55-.7 1.55-1.55V3.55C22 2.7 21.3 2 20.45 2zM8 18H5V9h3v9zM6.5 7.75a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM19 18h-3v-4.5c0-1.1-.4-1.75-1.4-1.75-1 0-1.6.7-1.6 1.75V18h-3V9h3v1.3c.5-.8 1.3-1.5 2.7-1.5 2 0 3.3 1.3 3.3 3.8V18z"/>
              </svg>
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="6"
                  stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="12" r="4"
                  stroke="currentColor" strokeWidth="2"/>
                <circle cx="17.5" cy="6.5" r="1"
                  fill="currentColor"/>
              </svg>
            </a>

            {/* FACEBOOK */}
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V10H7.5v3h2.7v8h3.3z"/>
              </svg>
            </a>

            {/* YOUTUBE */}
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="youtube-icon"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.4V8.6L15.8 12z"/>
              </svg>
            </a>

          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/careers">Careers</a>
          <a href="/contact">Contact</a>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <a href="/services">Artificial Intelligence</a>
          <a href="/services">Digital Solutions</a>
          <a href="/services">Business Solutions</a>
          <a href="/services">Technology Consulting</a>
        </div>

        {/* CONTACT */}
        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>
          <p>
            Let's build something innovative together.
          </p>

          <a href="/contact" className="footer-contact-btn">
            Get in Touch →
          </a>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} HyperTestInc. All rights reserved.
        </p>

        <span>
          AI · Digital Innovation · Business Solutions
        </span>
      </div>
    </footer>
  );
}