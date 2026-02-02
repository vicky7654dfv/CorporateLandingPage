import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Services.module.css';

import serviceImg1 from '../../assets/Services/1.webp';
import serviceImg2 from '../../assets/Services/2.webp';
import serviceImg3 from '../../assets/Services/3.webp';

const Services = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/Error');
  };

  const servicesData = [
    {
      id: 1,
      image: serviceImg1,
      title: "Predictive Analytics",
      description: "Leverage AI-driven models to forecast market trends and consumer behavior with 99% accuracy.",
      badge: "Data Science"
    },
    {
      id: 2,
      image: serviceImg2,
      title: "Digital Transformation",
      description: "Re-engineering legacy systems into agile, cloud-native infrastructures for the modern enterprise.",
      badge: "Architecture"
    },
    {
      id: 3,
      image: serviceImg3,
      title: "Cyber Resilience",
      description: "Fortify your digital assets with military-grade encryption and proactive threat hunting protocols.",
      badge: "Security"
    }
  ];

  return (
    <section className={styles.servicesSection}>
      <div className={`${styles.container} fade-in`} data-aos="fade-up">
        
        {/* Section Header */}
        <div className={styles.headerWrapper}>
          <h2 className={styles.sectionTitle}>
            Enterprise <span className={styles.titleAccent}>Solutions</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            We deploy bespoke strategies designed to navigate complexity and drive exponential growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className={styles.gridContainer}>
          {servicesData.map((service) => (
            <div 
              key={service.id} 
              className={styles.card} 
              onClick={handleNavigate}
              role="button"
              tabIndex={0}
            >
              <div className={styles.imageContainer}>
                <img src={service.image} alt={service.title} className={styles.cardImage} />
                <div className={styles.imageOverlay}></div>
                <span className={styles.cardBadge}>{service.badge}</span>
              </div>
              
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDescription}>{service.description}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.learnMore}>Learn More</span>
                  <span className={styles.arrowIcon}>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;