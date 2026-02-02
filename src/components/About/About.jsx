import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './About.module.css';
import aboutVideo from '../../assets/About/aboutVid.mp4'; 

const About = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const handleNavigate = () => {
    navigate('/Error');
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.log("Video autoplay blocked", err));
    }
  }, []);

  return (
    <section className={styles.aboutSection}>
      <div className={`${styles.container} fade-in`} data-aos="fade-up">
        
        <div className={styles.gridWrapper}>
          
          {/* Left Side: Content */}
          <div className={styles.contentColumn}>
            <div className={styles.badgeWrapper}>
              <span className={styles.badgeLine}></span>
              <span className={styles.badgeText}>Who We Are</span>
            </div>

            <h2 className={styles.headline}>
              Redefining Corporate <br />
              <span className={styles.headlineAccent}>Excellence & Strategy.</span>
            </h2>

            <p className={styles.description}>
              At Nexus Corp, we don't just anticipate the future; we engineer it. 
              Founded on the principles of data precision and creative audacity, 
              we partner with global leaders to dismantle barriers and build 
              sustainable ecosystems of growth.
            </p>

            <ul className={styles.featureList}>
              <li className={styles.featureItem}>
                <span className={styles.checkIcon}>✓</span>
                <span>Proprietary AI-Driven Insights</span>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.checkIcon}>✓</span>
                <span>Global Cross-Sector Expertise</span>
              </li>
            </ul>

            <button className={styles.ctaButton} onClick={handleNavigate}>
              <span className={styles.buttonText}>Read Our Story</span>
            </button>
          </div>

          {/* Right Side: Video */}
          <div className={styles.videoColumn}>
            <div className={styles.videoWrapper}>
              {/* The Video */}
              <video
                ref={videoRef}
                src={aboutVideo}
                className={styles.video}
                autoPlay
                muted
                loop
                playsInline
              />
              
              {/* Subtle Design Overlay (Tech Frame) */}
              <div className={styles.videoOverlay}></div>
              <div className={styles.borderFrame}></div>

              {/* Internal Floating Info Card */}
              <div className={styles.internalCard}>
                <div className={styles.cardIconBox}>
                  <span className={styles.cardIcon}>★</span>
                </div>
                <div className={styles.cardText}>
                  <span className={styles.cardTitle}>15+ Years</span>
                  <span className={styles.cardSubtitle}>Leading the Market</span>
                </div>
              </div>
            </div>
            
            {/* Decorative background accent (behind the box) */}
            <div className={styles.backGlow}></div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;