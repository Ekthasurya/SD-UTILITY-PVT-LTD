import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-container">
      {/* Overlay is handled in CSS via background-blend-mode or linear-gradient */}
      
      <div className="hero-content">
        <h1 className="hero-title">
          Complete utility solutions for <br />
          modern enterprises
        </h1>
        
        <p className="hero-description">
          We deliver integrated services across housekeeping, technical operations, and 
          soft services. From facility management to green energy, SD Utility handles what 
          matters most.
        </p>
        
        <div className="hero-buttons">
          <button className="btn btn-primary">Explore</button>
          <button className="btn btn-secondary">Learn more</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;