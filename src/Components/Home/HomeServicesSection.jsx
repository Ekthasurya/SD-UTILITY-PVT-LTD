import React from 'react';
import './HomeServicesSection.css';

const servicesData = [
  {
    id: 1,
    category: "General",
    title: "Housekeeping and sanitation",
    description: "Daily operations that keep facilities running clean",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", 
  },
  {
    id: 2,
    category: "Technical",
    title: "Utility operations and automation",
    description: "Systems that work without interruption or compromise",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80", 
  },
  {
    id: 3,
    category: "Soft",
    title: "Canteen and concierge services",
    description: "The details that make a workplace feel like home",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80", 
  }
];

const HomeServicesSection = () => {
  return (
    <section className="services-section">
      <div className="container">
        
        {/* Header */}
        <div className="section-header">
          <span className="label">Services</span>
          <h2 className="headline">What we do best</h2>
          <p className="sub-headline">
            Three pillars of expertise built on years of proven delivery
          </p>
        </div>

        {/* Grid */}
        <div className="cards-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="card">
              <div className="card-content">
                <span className="card-category">{service.category}</span>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.description}</p>
                
                <a href="#explore" className="explore-link">
                  Explore 
                  <span className="arrow">&rsaquo;</span>
                </a>
              </div>
              
              <div className="card-image-container">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="card-image" 
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HomeServicesSection;