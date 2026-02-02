import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Contact.module.css';

const Contact = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Redirecting to Error page as requested
    navigate('/Error');
  };

  return (
    <section className={styles.contactSection} id="contact-section">
      <div className={`${styles.container} fade-in`} data-aos="fade-up">
        
        {/* Left Side: Abstract Map / Info */}
        <div className={styles.infoWrapper}>
          <div className={styles.mapBackground}></div>
          <div className={styles.overlayContent}>
            <h3 className={styles.infoTitle}>Global Headquarters</h3>
            
            <div className={styles.infoItem}>
              <span className={styles.icon}>📍</span>
              <p>10 Marina Blvd, Tower 2, Level 39<br/>Singapore, 018983</p>
            </div>
            
            <div className={styles.infoItem}>
              <span className={styles.icon}>📧</span>
              <p>hello@nexuscorp.com</p>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📞</span>
              <p>+65 6123 4567</p>
            </div>

            <div className={styles.decorativeLine}></div>
            <p className={styles.operatingHours}>Mon - Fri: 09:00 - 18:00 (SGT)</p>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className={styles.formWrapper}>
          <div className={styles.formHeader}>
            <h2 className={styles.title}>
              Start a <span className={styles.highlight}>Conversation</span>
            </h2>
            <p className={styles.subtitle}>
              Ready to redefine your digital strategy? Our consultants are ready to assist.
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} autoComplete="on">
            
            <div className={styles.row}>
              {/* Name Field */}
              <div className={styles.inputGroup}>
                <label htmlFor="contact-name" className={styles.label}>
                  Name <span className={styles.required}>*</span>
                </label>
                <input 
                  type="text" 
                  id="contact-name" 
                  name="name" 
                  className={styles.input} 
                  placeholder="John Doe" 
                  required 
                  autoComplete="name"
                />
              </div>

              {/* Email Field */}
              <div className={styles.inputGroup}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email <span className={styles.required}>*</span>
                </label>
                <input 
                  type="email" 
                  id="contact-email" 
                  name="email" 
                  className={styles.input} 
                  placeholder="john@company.com" 
                  required 
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Service Selection */}
            <div className={styles.inputGroup}>
              <label htmlFor="contact-service" className={styles.label}>
                Area of Interest
              </label>
              <select 
                id="contact-service" 
                name="service" 
                className={styles.select}
                defaultValue=""
              >
                <option value="" disabled>Select a solution</option>
                <option value="strategy">Corporate Strategy</option>
                <option value="data">Data Intelligence</option>
                <option value="transformation">Digital Transformation</option>
                <option value="security">Cyber Security</option>
              </select>
            </div>

            {/* Message Field */}
            <div className={styles.inputGroup}>
              <label htmlFor="contact-message" className={styles.label}>
                Project Brief <span className={styles.required}>*</span>
              </label>
              <textarea 
                id="contact-message" 
                name="message" 
                className={styles.textarea} 
                placeholder="Briefly describe your objectives..." 
                required
                rows="4"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button type="submit" className={styles.submitButton}>
              <span className={styles.btnText}>Send Inquiry</span>
              <span className={styles.btnIcon}>→</span>
            </button>
            
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;