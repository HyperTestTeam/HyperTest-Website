import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Apply.css";

function Apply() {
  const { position } = useParams();
  const navigate = useNavigate();

  const selectedPosition = decodeURIComponent(position || "");
  const normalizedPosition = selectedPosition.toLowerCase().replace(/-/g, " ");

  const isInternalHiring = normalizedPosition === "internal hiring";
  const isCareerProgression =
  normalizedPosition === "career progression";

  const applicationTitle = isInternalHiring
    ? "Internal Hiring Application"
    : `${selectedPosition} Application`;

  const [formData, setFormData] = useState({
    fullName: "",
    employeeId: "",
    currentRole: "",
    email: "",
    phone: "",
    college: "",
    qualification: "",
    position: "",
    resume: null,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [fileKey, setFileKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // Handle inputs with real-time validation
  const handleChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    // Full Name, Current Role and College: alphabets and spaces
    if (
      name === "fullName" ||
      name === "currentRole" ||
      name === "college"
    ) {
      updatedValue = value.replace(/[^A-Za-z\s]/g, "");
    }

    // Employee ID: alphanumeric only
    if (name === "employeeId") {
      updatedValue = value.replace(/[^A-Za-z0-9]/g, "");
    }

    // Email: first character alphabet and Gmail.com or gm.co
    if (name === "email") {
      updatedValue = value.replace(/[^A-Za-z0-9._%+-@]/g, "");

      if (updatedValue.length > 0 && !/^[A-Za-z]/.test(updatedValue)) {
        return;
      }

      const atCount = (updatedValue.match(/@/g) || []).length;

      if (atCount > 1) {
        return;
      }

      if (updatedValue.includes("@")) {
        const domain = updatedValue.split("@")[1];

        if (
          !"gmail.com".startsWith(domain) &&
          !"gm.co".startsWith(domain)
        ) {
          return;
        }
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  // Phone: only 10 digits
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      phone: value,
    }));

    setErrors((prev) => ({
      ...prev,
      phone: "",
    }));

    setSuccess("");
  };

  // Resume
  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    setFormData((prev) => ({
      ...prev,
      resume: file || null,
    }));

    setErrors((prev) => ({
      ...prev,
      resume: "",
    }));

    setSuccess("");
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    // Name - alphabets and spaces only
    const nameRegex = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;

    if (!nameRegex.test(formData.fullName.trim())) {
      newErrors.fullName =
        "Name must contain only alphabets and spaces.";
    }

    // Employee ID - Career Progression, Employment and Internal Hiring
    if (
      isCareerProgression ||
      isInternalHiring ||
      normalizedPosition === "employment"
    ) {
      if (!/^[A-Za-z0-9]+$/.test(formData.employeeId.trim())) {
        newErrors.employeeId =
          "Employee ID must contain only letters and numbers.";
      }
    }

    // Current Role - Career Progression and Employment
    if (isCareerProgression || normalizedPosition === "employment") {
      if (!/^[A-Za-z]+$/.test(formData.currentRole.trim())) {
        newErrors.currentRole =
          "Current Position must contain only alphabets.";
      }
    }

    // Email - must start with an alphabet and end with @gmail.com or @gm.co
    const emailRegex =
      /^[A-Za-z][A-Za-z0-9._%+-]*@(gmail\.com|gm\.co)$/;

    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email =
        "Enter a valid email starting with an alphabet and ending with @gmail.com or @gm.co.";
    }

    // Phone - exactly 10 digits, starting from 6 to 9
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone =
        "Phone number must contain exactly 10 digits and start with 6-9.";
    }

    // College / Department - not required for Employment
    if (normalizedPosition !== "employment") {
      if (!nameRegex.test(formData.college.trim())) {
        newErrors.college =
          "College Name / Department must contain only alphabets and spaces.";
      }
    }

    // Qualification
    if (!formData.qualification) {
      newErrors.qualification =
        "Please select your qualification.";
    }

    // Position / Interested Course
    if (!formData.position.trim()) {
      newErrors.position =
        "Please select or enter your position.";
    }

    // Resume
    if (!formData.resume) {
      newErrors.resume = "Please upload your resume.";
    } else {
      const fileName = formData.resume.name.toLowerCase();

      const isPDF = fileName.endsWith(".pdf");
      const isDOCX = fileName.endsWith(".docx");

      if (!isPDF && !isDOCX) {
        newErrors.resume =
          "Only PDF and DOCX files are allowed.";
      } else if (formData.resume.size > 2 * 1024 * 1024) {
        newErrors.resume =
          "Resume size must not exceed 2MB.";
      }
    }

    return newErrors;
  };

  // Submit application to Django Backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSuccess("");
    setSubmitting(true);

    // FormData is required because resume is a file
    const data = new FormData();

    data.append("full_name", formData.fullName.trim());

    data.append("application_type", selectedPosition);

    data.append("employee_id", formData.employeeId.trim());

    data.append("current_role", formData.currentRole.trim());

    data.append("email", formData.email.trim());

    data.append("phone", formData.phone);

    data.append("college_department", formData.college.trim());

    data.append("qualification", formData.qualification);

    data.append("position", formData.position);

    data.append("resume", formData.resume);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/careers/submit/",
        {
          method: "POST",
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Application submission failed."
        );
      }

      setSuccess(
        result.message ||
          `${selectedPosition} application submitted successfully!`
      );

      // Reset form after successful submission
      setFormData({
        fullName: "",
        employeeId: "",
        currentRole: "",
        email: "",
        phone: "",
        college: "",
        qualification: "",
        position: "",
        resume: null,
      });

      setErrors({});
      setFileKey((prev) => prev + 1);
    } catch (error) {
      setErrors({
        submit: error.message || "Unable to connect to the server.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="apply-page">

      {/* Header */}
      <header className="apply-header">
        <h1>{applicationTitle}</h1>

        <p>
          Apply to HyperTest Inc. by filling in
          your details below.
        </p>
      </header>

      <div className="apply-content">

        <div className="apply-card">

          {/* Heading */}
          <div className="apply-card-heading">
            <h2>{selectedPosition} Form</h2>

            <p>
              Fill in all the required information
              to submit your application.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="apply-form"
          >

            {/* Full Name */}
            <div className="apply-form-group">
              <label htmlFor="fullName">
                Full Name
              </label>

              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                pattern="[A-Za-z]+( [A-Za-z]+)*"
                title="Name should contain only letters and spaces."
                required
              />

              {errors.fullName && (
                <span className="apply-error">
                  {errors.fullName}
                </span>
              )}
            </div>

            {/* Employee ID - Internal Hiring */}
            {(isCareerProgression ||
              normalizedPosition === "employment" ||
              isInternalHiring) && (
              <div className="apply-form-group">
                <label htmlFor="employeeId">
                  Employee ID
                </label>

                <input
                  type="text"
                  id="employeeId"
                  name="employeeId"
                  placeholder="Enter your Employee ID"
                  value={formData.employeeId}
                  onChange={handleChange}
                  required
                />

                {errors.employeeId && (
                  <span className="apply-error">
                    {errors.employeeId}
                  </span>
                )}
              </div>
            )}

            {/* Current Role - Employment only */}
            {(isCareerProgression ||
              normalizedPosition === "employment") && (
              <div className="apply-form-group">
                <label htmlFor="currentRole">
                  Current Position
                </label>

                <input
                  type="text"
                  id="currentRole"
                  name="currentRole"
                  placeholder="Enter your current position"
                  value={formData.currentRole}
                  onChange={handleChange}
                  required
                />

                {errors.currentRole && (
                  <span className="apply-error">
                    {errors.currentRole}
                  </span>
                )}
              </div>
            )}

            {/* Email */}
            <div className="apply-form-group">
              <label htmlFor="email">
                Email Address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your Gmail address"
                value={formData.email}
                onChange={handleChange}
                pattern="[A-Za-z][A-Za-z0-9._%+-]*@(gmail\.com|gm\.co)"
                title="Email must start with an alphabet and end with @gmail.com or @gm.co."
                required
              />

              {errors.email && (
                <span className="apply-error">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Phone */}
            <div className="apply-form-group">
              <label htmlFor="phone">
                Phone Number
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter 10-digit phone number"
                value={formData.phone}
                onChange={handlePhoneChange}
                maxLength="10"
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                required
              />

              {errors.phone && (
                <span className="apply-error">
                  {errors.phone}
                </span>
              )}
            </div>

            {/* College / Department - Not shown for Employment */}
            {normalizedPosition !== "employment" && (
              <div className="apply-form-group">
                <label htmlFor="college">
                  {isInternalHiring
                    ? "Current Department"
                    : "College Name"}
                </label>

                <input
                  type="text"
                  id="college"
                  name="college"
                  placeholder={
                    isInternalHiring
                      ? "Enter your current department"
                      : "Enter your college name"
                  }
                  value={formData.college}
                  onChange={handleChange}
                  required
                />

                {errors.college && (
                  <span className="apply-error">
                    {errors.college}
                  </span>
                )}
              </div>
            )}

            {/* Qualification */}
            <div className="apply-form-group">
              <label htmlFor="qualification">
                Qualification
              </label>

              <select
                id="qualification"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Qualification
                </option>

                <option value="Diploma">Diploma</option>
                <option value="BTech">B.Tech</option>
                <option value="BE">B.E.</option>
                <option value="BSc">B.Sc</option>
                <option value="BCA">BCA</option>
                <option value="MTech">M.Tech</option>
                <option value="MBA">MBA</option>
                <option value="MCA">MCA</option>
                <option value="Other">Other</option>
              </select>

              {errors.qualification && (
                <span className="apply-error">
                  {errors.qualification}
                </span>
              )}
            </div>

            {/* Position / Interested Course */}
            {normalizedPosition === "training" ? (
              <div className="apply-form-group">
                <label htmlFor="position">
                  Interested Course
                </label>

                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Interested Course</option>
                  <option value="Python Programming">Python Programming</option>
                  <option value="Java Programming">Java Programming</option>
                  <option value="Full Stack Web Development">Full Stack Web Development</option>
                  <option value="Frontend Development">Frontend Development</option>
                  <option value="Backend Development">Backend Development</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Artificial Intelligence & Machine Learning">Artificial Intelligence & Machine Learning</option>
                  <option value="Data Analytics">Data Analytics</option>
                  <option value="Cloud Computing">Cloud Computing</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Other">Other</option>
                </select>

                {errors.position && (
                  <span className="apply-error">
                    {errors.position}
                  </span>
                )}
              </div>

            ) : normalizedPosition === "internships" ? (
              <div className="apply-form-group">
                <label htmlFor="position">
                  Position Applying For
                </label>

                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Internship Position</option>
                  <option value="Software Development Intern">Software Development Intern</option>
                  <option value="Web Development Intern">Web Development Intern</option>
                  <option value="Python Developer Intern">Python Developer Intern</option>
                  <option value="Java Developer Intern">Java Developer Intern</option>
                  <option value="Frontend Developer Intern">Frontend Developer Intern</option>
                  <option value="Backend Developer Intern">Backend Developer Intern</option>
                  <option value="Data Science Intern">Data Science Intern</option>
                  <option value="AI/ML Intern">AI/ML Intern</option>
                  <option value="Data Analyst Intern">Data Analyst Intern</option>
                  <option value="Other">Other</option>
                </select>

                {errors.position && (
                  <span className="apply-error">
                    {errors.position}
                  </span>
                )}
              </div>

            ) : normalizedPosition === "placements" ? (
              <div className="apply-form-group">
                <label htmlFor="position">
                  Position Applying For
                </label>

                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Placement Position</option>
                  <option value="Software Developer">Software Developer</option>
                  <option value="Web Developer">Web Developer</option>
                  <option value="Python Developer">Python Developer</option>
                  <option value="Java Developer">Java Developer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Data Analyst">Data Analyst</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="AI/ML Engineer">AI/ML Engineer</option>
                  <option value="Cloud Engineer">Cloud Engineer</option>
                  <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
                  <option value="Software Testing Engineer">Software Testing Engineer</option>
                  <option value="Other">Other</option>
                </select>

                {errors.position && (
                  <span className="apply-error">
                    {errors.position}
                  </span>
                )}
              </div>

            ) : normalizedPosition === "employment" ? (
              <div className="apply-form-group">
                <label htmlFor="position">
                  Position Applying For
                </label>

                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Employment Position</option>
                  <option value="Software Engineer">Software Engineer</option>
                  <option value="Senior Software Engineer">Senior Software Engineer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Python Developer">Python Developer</option>
                  <option value="Java Developer">Java Developer</option>
                  <option value="Data Analyst">Data Analyst</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="AI/ML Engineer">AI/ML Engineer</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                  <option value="Cloud Engineer">Cloud Engineer</option>
                  <option value="Project Manager">Project Manager</option>
                  <option value="Team Lead">Team Lead</option>
                  <option value="Technical Lead">Technical Lead</option>
                  <option value="QA Engineer">QA Engineer</option>
                  <option value="Other">Other</option>
                </select>

                {errors.position && (
                  <span className="apply-error">
                    {errors.position}
                  </span>
                )}
              </div>

            ) : (
              <div className="apply-form-group">
                <label htmlFor="position">
                  Position
                </label>

                <input
                  type="text"
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="Enter your position"
                  required
                />

                {errors.position && (
                  <span className="apply-error">
                    {errors.position}
                  </span>
                )}
              </div>
            )}

            {/* Resume */}
            <div className="apply-form-group">
              <label htmlFor="resume">
                Upload Resume
              </label>

              <input
                key={fileKey}
                type="file"
                id="resume"
                name="resume"
                accept=".pdf,.docx"
                onChange={handleResumeChange}
                required
              />

              <small>
                Accepted formats: PDF, DOCX |
                Maximum size: 2MB
              </small>

              {errors.resume && (
                <span className="apply-error">
                  {errors.resume}
                </span>
              )}
            </div>

            {/* Server Error */}
            {errors.submit && (
              <div className="apply-error">
                {errors.submit}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="apply-success">
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="apply-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>

            {/* Back */}
            <button
              type="button"
              className="apply-back-btn"
              onClick={() => navigate("/careers")}
            >
              Back to Careers
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Apply;