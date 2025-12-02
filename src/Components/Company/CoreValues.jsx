import React from 'react';
import './CoreValues.css';
import { Handshake } from 'lucide-react';

const featuresData = [
  {
    id: 1,
    title: "Integrity",
    text: "We do the right thing, always.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-handshake-icon lucide-handshake"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>
    ),
    color: "#d4af37" // Gold/Yellow accent
  },
  {
    id: 2,
    title: "Excellence",
    text: "We strive for the highest quality in every task.t",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles-icon lucide-sparkles"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>
    ),
    color: "#999"
  },
  {
    id: 3,
    title: "Accountability",
    text: "We take ownership and deliver what we promise.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-icon lucide-shield"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
    ),
    color: "#999"
  },
  {
    id: 4,
    title: "Innovation",
    text: "We embrace change and drive smart solutions",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lightbulb-icon lucide-lightbulb"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
    ),
    color: "#999"
  },
  {
    id: 5,
    title: "Teamwork",
    text: "We grow together through collaboration.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users-icon lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>
    ),
    color: "#999"
  },
  {
    id: 6,
    title: "DEVELOPMENT",
    text: "Lorem ipsum dolor sit amet",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
    color: "#999"
  }
];

const CoreValues = () => {
  return (
    <section className="wcu-section">
      <div className="wcu-container">
        
        {/* Left Side: Images */}
        <div className="wcu-image-wrapper">
          {/* Background Texture Image */}
          <div className="wcu-bg-image"></div>
          {/* Foreground Team Image */}
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
            alt="Team Working" 
            className="wcu-main-image" 
          />
        </div>

        {/* Right Side: Content */}
        <div className="wcu-content">
          <h2 className="wcu-heading">Our Core Values</h2>
          <p className="wcu-description">
            Etiam pulvinar urna sit amet eros tempus varius. Nullam commodo dolor sit accumsan dignissim. Aliquam aliquet non mi non varius. Nulla lacinia ex a sem consectetur.
          </p>

          <div className="wcu-grid">
            {featuresData.map((item) => (
              <div key={item.id} className="wcu-feature-item">
                <div className="wcu-icon" style={{ color: item.color }}>
                  {item.icon}
                </div>
                <div className="wcu-text-block">
                  <h4 className="wcu-feature-title">{item.title}</h4>
                  <span className="wcu-feature-subtitle">{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CoreValues;