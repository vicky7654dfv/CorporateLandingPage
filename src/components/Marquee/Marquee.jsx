import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Marquee.module.css';

const Marquee = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/Error');
  };

  const updates = [
    "NEXUS CORP ACQUIRES LEADING AI FIRM 'SYNTHETIX'",
    "Q3 REPORT: GLOBAL REVENUE SURPASSES $500M TARGET",
    "NEW SUSTAINABILITY PROTOCOLS LAUNCHED ACROSS APAC REGION",
    "AWARDED 'BEST ENTERPRISE CONSULTANCY' BY TECH WEEK 2025",
    "CEO ANNOUNCES NEW STRATEGIC PARTNERSHIP WITH CLOUD GIANT",
  ];

  return (
    <section className={styles.pulseSection}>
      <div className={`${styles.container} fade-in`} data-aos="fade-up">
        
        {/* Header with Breathing Space */}
        <div className={styles.headerWrapper}>
          <h2 className={styles.sectionTitle}>
            Market <span className={styles.titleAccent}>Pulse</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Real-time insights and strategic developments shaping our ecosystem.
          </p>
        </div>

        {/* Informative Ticker Area */}
        <div className={styles.tickerFrame}>
          <div className={styles.tickerTrack}>
            
            {/* Original Set */}
            {updates.map((text, index) => (
              <div key={index} className={styles.tickerItem} onClick={handleNavigate}>
                <span className={styles.indicator}></span>
                <span className={styles.tickerText}>{text}</span>
              </div>
            ))}

            {/* Duplicate Set for Infinite Scroll */}
            {updates.map((text, index) => (
              <div key={`dup-${index}`} className={styles.tickerItem} onClick={handleNavigate}>
                <span className={styles.indicator}></span>
                <span className={styles.tickerText}>{text}</span>
              </div>
            ))}

          </div>
          
          {/* Gradient Fade Edges */}
          <div className={styles.fadeLeft}></div>
          <div className={styles.fadeRight}></div>
        </div>

      </div>
    </section>
  );
};

export default Marquee;