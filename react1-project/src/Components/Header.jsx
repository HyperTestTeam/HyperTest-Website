
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname);
    setMenuOpen(false);
  }

  const closeMenu = () => setMenuOpen(false);

// PREVENT BACKGROUND SCROLL WHEN MENU IS OPEN
useEffect(() => {
  if (!menuOpen) return;

  const scrollPosition = window.scrollY;

  const preventBackgroundScroll = (e) => {
    const nav = document.querySelector(".header-nav");

    // NAVIGATION MENU INSIDE SCROLL ALLOW
    if (nav && nav.contains(e.target)) {
      return;
    }

    e.preventDefault();
  };

  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.width = "100%";
  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden";

  document.addEventListener("touchmove", preventBackgroundScroll, {
    passive: false,
  });

  document.addEventListener("wheel", preventBackgroundScroll, {
    passive: false,
  });

  return () => {
    document.removeEventListener("touchmove", preventBackgroundScroll);
    document.removeEventListener("wheel", preventBackgroundScroll);

    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";

    window.scrollTo(0, scrollPosition);
  };
}, [menuOpen]);

  // ACTIVE LINK CHECK
  const isActive = (path) => location.pathname === path;

  return (
    <header className="hyper-header">

      {/* LOGO */}
      <div className="header-logo">
        <Link to="/" onClick={closeMenu}>
          <img src="/HyperTest_logo.png" alt="HyperTestInc Logo" />
        </Link>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* NAVIGATION */}
      <nav className={`header-nav ${menuOpen ? "active" : ""}`}>

        <Link
          to="/"
          className={isActive("/") ? "active-link" : ""}
          onClick={closeMenu}
        >
          Home
        </Link>

        <Link
          to="/about"
          className={isActive("/about") ? "active-link" : ""}
          onClick={closeMenu}
        >
          About Us
        </Link>

        <Link
          to="/services"
          className={isActive("/services") ? "active-link" : ""}
          onClick={closeMenu}
        >
          Services
        </Link>

        <Link
          to="/careers"
          className={isActive("/careers") ? "active-link" : ""}
          onClick={closeMenu}
        >
          Careers
        </Link>

        <Link
          to="/contact"
          className="header-contact-btn"
          onClick={closeMenu}
        >
          Contact Us →
        </Link>

      </nav>

    </header>
  );
}