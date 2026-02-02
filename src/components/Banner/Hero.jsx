import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CountUp from 'react-countup';
import styles from './Hero.module.css';
import bgVid from '../../assets/Hero/bgVid.mp4'; // Ensure this path exists

const Hero = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay prevented by browser policy:", error);
      });
    }
  }, []);

  const handleNavigate = () => {
    navigate('/Error');
  };

  return (
    <section 
      className={`${styles.heroSection} fade-in`} 
      data-aos="fade-in" 
      data-aos-duration="1000"
    >
      <div className={styles.videoContainer}>
        <video
          ref={videoRef}
          src={bgVid}
          className={styles.backgroundVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className={styles.videoOverlay}></div>
      </div>

      <div className={styles.heroContent}>
        <div className={styles.contentWrapper}>
          
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            <span className={styles.badgeText}>Global Strategic Consultancy</span>
          </div>
          
          <h1 className={styles.heroTitle}>
            Architecting The
            <br />
            <span className={styles.titleHighlight}>Future of Enterprise</span>
          </h1>
          
          <p className={styles.heroDescription}>
            We combine proprietary data intelligence with world-class strategy to 
            transform market challengers into industry dominators.
          </p>
          
          <div className={styles.ctaButtons}>
            <button 
              className={styles.primaryButton}
              onClick={handleNavigate}
            >
              <span className={styles.buttonText}>Start Transformation</span>
              <span className={styles.buttonIcon}>→</span>
            </button>
            <button 
              className={styles.secondaryButton}
              onClick={handleNavigate}
            >
              <span className={styles.buttonText}>Explore Case Studies</span>
            </button>
          </div>

          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>
                <CountUp end={98} suffix="%" duration={3} />
              </div>
              <div className={styles.statLabel}>Success Rate</div>
            </div>
            
            <div className={styles.statDivider}></div>
            
            <div className={styles.statItem}>
              <div className={styles.statNumber}>
                <CountUp end={500} suffix="M+" duration={3} />
              </div>
              <div className={styles.statLabel}>Revenue Generated</div>
            </div>
            
            <div className={styles.statDivider}></div>
            
            <div className={styles.statItem}>
              <div className={styles.statNumber}>
                <CountUp end={24} suffix="/7" duration={3} />
              </div>
              <div className={styles.statLabel}>Global Support</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;