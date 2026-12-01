import { useState } from "react";
import { apiUrl } from "../api";
import { MapPin, Mail } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formMessage, setFormMessage] = useState("");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setFormMessage("");
  };

  // FORM SUBMISSION + VALIDATION + BACKEND CONNECTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    // NAME VALIDATION
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name.trim())) {
      newErrors.name = "Name should contain letters only.";
    }

    // PHONE VALIDATION
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone =
        "Phone number must be 10 digits and start with 6, 7, 8 or 9.";
    }

    // EMAIL VALIDATION
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // SUBJECT VALIDATION
    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    // MESSAGE VALIDATION
    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);

    // STOP IF VALIDATION ERRORS EXIST
    if (Object.keys(newErrors).length > 0) {
      setFormMessage("");
      return;
    }

    // SEND DATA TO DJANGO BACKEND
    setFormMessage("Sending your message...");

    try {
      const response = await fetch(
        apiUrl("/api/contact/submit/"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setFormMessage(
          result.message ||
            "Thank you! Your message has been submitted successfully."
        );

        // CLEAR FORM AFTER SUCCESS
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
        });

        setErrors({});
      } else {
        setFormMessage(
          result.error || "Unable to submit your message."
        );
      }
    } catch {
      setFormMessage(
        "Unable to connect to the backend. Please try again."
      );
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-page">

        {/* CONTACT HERO */}

        <div className="contact-heading">
          <div className="contact-heading-content">

            <h1>Contact Us</h1>

            <h2>We will be in touch shortly.</h2>

            <div className="contact-heading-line"></div>

          </div>
        </div>

        {/* ADDRESS CARDS */}

        <div className="contact-info-grid">

          <article className="contact-info-card">
            <span className="contact-info-icon"><MapPin size={28} strokeWidth={2.2} aria-hidden="true" /></span>

            <h3>Houston Address</h3>

            <p>
              10685-B Hazelhurst Dr #1000,
              <br />
              Houston TX 77043
            </p>
          </article>

          <article className="contact-info-card">
            <span className="contact-info-icon"><MapPin size={28} strokeWidth={2.2} aria-hidden="true" /></span>

            <h3>Address India</h3>

            <p>
              Flat No 101, Door No: 10, A Square Business Center,
              <br />
              28-2 1/1, Waltair Main Rd, beside Mira Collections,
              <br />
              Waltair Uplands, Siripuram,
              <br />
              Visakhapatnam, Andhra Pradesh 530002
            </p>
          </article>

          <article className="contact-info-card">
            <span className="contact-info-icon"><Mail size={28} strokeWidth={2.2} aria-hidden="true" /></span>

            <h3>Email Address</h3>

            <p>
              <a href="mailto:info@hypertestinc.in">
                info@hypertestinc.in
              </a>
            </p>
          </article>

        </div>

        {/* CALL TO ACTION */}

        <div className="contact-callout">
          <h2>Ready to transform your digital presence?</h2>

          <a href="/careers" className="btn btn-primary">
            Explore  →
          </a>
        </div>

        {/* CONTACT FORM + MAP */}

        <div className="contact-form-layout">

          {/* LEFT SIDE - FORM */}

          <div className="contact-form-left">

            <div className="contact-form-intro">

              <span className="eyebrow">LET'S TALK</span>

              <h2>Send us a message</h2>

              <p>
                Have a question or a project in mind?
                Share your details and our team will
                be happy to hear from you.
              </p>

              <div className="contact-detail">
                <Mail size={20} strokeWidth={2.2} aria-hidden="true" />{" "}
                <a href="mailto:info@hypertestinc.in">
                  info@hypertestinc.in
                </a>
              </div>

            </div>

            {/* CONTACT FORM */}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* NAME */}

              <div className="field">

                <label htmlFor="contact-name">
                  Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />

                {errors.name && (
                  <p className="contact-error">
                    {errors.name}
                  </p>
                )}

              </div>

              {/* COMPANY */}

              <div className="field">

                <label htmlFor="contact-company">
                  Company
                </label>

                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                />

              </div>

              {/* PHONE */}

              <div className="field">

                <label htmlFor="contact-phone">
                  Phone
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");

                    setFormData((prev) => ({
                      ...prev,
                      phone: value,
                    }));

                    setErrors((prev) => ({
                      ...prev,
                      phone: "",
                    }));

                    setFormMessage("");
                  }}
                />

                {errors.phone && (
                  <p className="contact-error">
                    {errors.phone}
                  </p>
                )}

              </div>

              {/* EMAIL */}

              <div className="field">

                <label htmlFor="contact-email">
                  Email
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="text"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <p className="contact-error">
                    {errors.email}
                  </p>
                )}

              </div>

              {/* SUBJECT */}

              <div className="field full">

                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                />

                {errors.subject && (
                  <p className="contact-error">
                    {errors.subject}
                  </p>
                )}

              </div>

              {/* MESSAGE */}

              <div className="field full">

                <label htmlFor="contact-message">
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                />

                {errors.message && (
                  <p className="contact-error">
                    {errors.message}
                  </p>
                )}

              </div>

              {/* SUBMIT */}

              <div className="field full contact-submit-row">

                <button
                  className="btn btn-primary"
                  type="submit"
                >
                  Send Message ↗
                </button>

                <div
                  className="notice"
                  role="status"
                >
                  {formMessage ||
                    "We look forward to hearing from you."}
                </div>

              </div>

            </form>

          </div>

          {/* RIGHT SIDE - MAP */}

          <div className="contact-map-column">

            <div className="contact-map-heading">

              <span className="eyebrow">
                OUR LOCATION
              </span>

              <h2>Visit Our Office</h2>

              <p>
                Find us in Siripuram, Visakhapatnam.
              </p>

            </div>

            <div className="contact-map-wrapper">

              <iframe
                title="HyperTest Inc India Office"
                src="https://maps.google.com/maps?q=Flat%20No%20101%2C%20A%20Square%20Business%20Center%2C%2028-2%201%2F1%2C%20Waltair%20Main%20Road%2C%20Siripuram%2C%20Visakhapatnam%2C%20Andhra%20Pradesh%20530002&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

            </div>

            <div className="contact-map-address">

              <span className="contact-info-icon"><MapPin size={28} strokeWidth={2.2} aria-hidden="true" /></span>

              <div>

                <h3>India Office</h3>

                <p>
                  A Square Business Center,
                  Waltair Main Road, Siripuram,
                  Visakhapatnam, Andhra Pradesh 530002
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;