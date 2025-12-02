import React from 'react';
import './CTASection.css';

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="container">
        
        {/* Text Content */}
        <div className="cta-content">
          <h2 className="cta-title">
            Ready to transform your <br />
            facility
          </h2>
          <p className="cta-subtitle">
            Let us show you what integrated facility management looks like in practice
          </p>
          
          <div className="cta-buttons">
            <button className="btn btn-primary">Contact</button>
            <button className="btn btn-secondary">Explore</button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="cta-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
            alt="Colleagues relaxing in a modern office" 
            className="cta-image" 
          />
        </div>

      </div>
    </section>
  );
};

export default CTASection;