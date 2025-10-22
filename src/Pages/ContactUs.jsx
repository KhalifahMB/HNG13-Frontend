import React, { useState } from "react";
import "../styles/contact.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    // Full name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitted(true);
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
      setErrors({});
    }
  };

  const handleCloseSuccess = () => {
    setIsSubmitted(false);
  };

  return (
    <main className="contact-page" aria-label="Contact Us Page">
      <div className="contact-container">
        <header className="contact-header">
          <h1>Contact Us</h1>
          <p>
            We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </header>

        {isSubmitted && (
          <div
            className="success-message"
            data-testid="test-contact-success"
            role="alert"
          >
            <div className="success-content">
              <h2>Thank you for your message!</h2>
              <p>
                We have received your message and will get back to you soon.
              </p>
              <button
                type="button"
                className="close-success-btn"
                onClick={handleCloseSuccess}
                aria-label="Close success message"
              >
                ×
              </button>
            </div>
          </div>
        )}

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="fullName" className="form-label">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className={`form-input ${errors.fullName ? "error" : ""}`}
              data-testid="test-contact-name"
              aria-describedby={errors.fullName ? "error-fullName" : undefined}
              aria-required="true"
            />
            {errors.fullName && (
              <div
                id="error-fullName"
                className="error-message"
                data-testid="test-contact-error-name"
                role="alert"
              >
                {errors.fullName}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`form-input ${errors.email ? "error" : ""}`}
              data-testid="test-contact-email"
              aria-describedby={errors.email ? "error-email" : undefined}
              aria-required="true"
            />
            {errors.email && (
              <div
                id="error-email"
                className="error-message"
                data-testid="test-contact-error-email"
                role="alert"
              >
                {errors.email}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="subject" className="form-label">
              Subject <span className="required">*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className={`form-input ${errors.subject ? "error" : ""}`}
              data-testid="test-contact-subject"
              aria-describedby={errors.subject ? "error-subject" : undefined}
              aria-required="true"
            />
            {errors.subject && (
              <div
                id="error-subject"
                className="error-message"
                data-testid="test-contact-error-subject"
                role="alert"
              >
                {errors.subject}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Message <span className="required">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              className={`form-textarea ${errors.message ? "error" : ""}`}
              rows="6"
              data-testid="test-contact-message"
              aria-describedby={errors.message ? "error-message" : undefined}
              aria-required="true"
              placeholder="Please enter at least 10 characters..."
            />
            {errors.message && (
              <div
                id="error-message"
                className="error-message"
                data-testid="test-contact-error-message"
                role="alert"
              >
                {errors.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="submit-btn"
            data-testid="test-contact-submit"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
};

export default ContactUs;
