import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Error.module.css';

const Error = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1); // Go back one step in history
  };

  const handleGoHome = () => {
    navigate('/'); // Go to root
    window.scrollTo(0, 0);
  };

  return (
    <section className={`${styles.errorSection} fade-in`}>
      <div className={styles.container}>
        
        <h1 className={styles.errorCode} data-text="404">404</h1>
        
        <div className={styles.content}>
          <h2 className={styles.title}>System Malfunction</h2>
          <p className={styles.description}>
            The digital coordinates you are looking for do not exist or have been moved to a secure sector.
          </p>
          
          <div className={styles.buttonGroup}>
            <button className={styles.backButton} onClick={handleGoBack}>
              ← Go Back
            </button>
            <button className={styles.homeButton} onClick={handleGoHome}>
              Return Home
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Error;