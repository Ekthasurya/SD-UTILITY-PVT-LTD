import React from 'react';
import './FeatureCards.css';

const featuresData = [
  {
    id: 1,
    title: "Our Mission",
    description: "To deliver exceptional facility management services that support the operational goals of our clients, while fostering a clean, safe, and productive environment.",
    iconColor: "#ff4d30", // Orange-Red
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-up-right-icon lucide-move-up-right"><path d="M13 5H19V11"/><path d="M19 5L5 19"/></svg>
    )
  },
  {
    id: 2,
    title: "Our Vision",
    description: "To be the most trusted and innovative facility services partner in India, recognized for our integrity, people-first approach, and sustainable practices.",
    iconColor: "#111111", // Black
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-no-axes-column-increasing-icon lucide-chart-no-axes-column-increasing"><path d="M5 21v-6"/><path d="M12 21V9"/><path d="M19 21V3"/></svg>
    )
  },
//   {
//     id: 3,
//     title: "Professional Team",
//     description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     iconColor: "#ff4d30", // Orange-Red
//     icon: (
//       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
//         <circle cx="12" cy="7" r="4" />
//       </svg>
//     )
//   }
];

const FeatureCards = () => {
  return (
    <section className="features-section">
      <div className="features-container">
        {featuresData.map((feature) => (
          <div key={feature.id} className="feature-card">
            
            <div 
              className="icon-circle" 
              style={{ backgroundColor: feature.iconColor }}
            >
              {feature.icon}
            </div>

            <div className="card-content">
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-desc">{feature.description}</p>
            </div>
            
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCards;