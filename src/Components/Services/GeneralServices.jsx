import React from 'react';
import './GeneralServices.css';

// const servicesData = [
//   {
//     id: 1,
//     title: "Housekeeping, Sanitation & Fumigation",
//     description: "Complete hygiene care including housekeeping, sanitation and fumigation designed to enhance cleanliness, control pests and improve workplace safety.",
//     image: "https://plus.unsplash.com/premium_photo-1664910129629-ede7110f57fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG91c2VrZWVwaW5nJTIwc3RhZmZ8ZW58MHx8MHx8fDA%3D", // Brick wall keypad
//   },
//   {
//     id: 2,
//     title: "Horticulture",
//     description: "Complete horticulture management focused on landscaping, plantation, pruning and sustainable green maintenance for commercial and residential sites.",
//     image: "https://plus.unsplash.com/premium_photo-1661774504176-dead555a2dff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D", // Smart lock context (placeholder)
//     // Better placeholder for smart lock:
//     image: "https://plus.unsplash.com/premium_photo-1661774504176-dead555a2dff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D"
//   },
//   {
//     id: 3,
//     title: "Total R&M (MEPCC)",
//     description: "Total R&M solutions for MEPCC infrastructure focused on reliability, efficiency, quick fault resolution and continuous operational support.",
//     image: "https://images.unsplash.com/photo-1517646331032-9e8563c523a1?auto=format&fit=crop&w=800&q=80", // Fire alarm / Red box
//   },
//   {
//     id: 4,
//     title: "General ManPower",
//     description: "Trusted general workforce for industrial, commercial and residential sites, supporting operations with flexibility, discipline and efficiency.",
//     image: "https://plus.unsplash.com/premium_photo-1661491908625-fe763cef600b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D", // CCTV
//   },
//   {
//     id: 5,
//     title: "Emergency Support",
//     description: "Round-the-clock emergency support minimizing risk, reducing downtime and providing on-ground help whenever urgent operational issues arise.",
//     image: "https://plus.unsplash.com/premium_photo-1681995597172-bb5f1392e320?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D", // Security Guard
//   },
//   {
//     id: 6,
//     title: "Equipment Rental",
//     description: "Well-maintained machines and equipment on hire to reduce capital cost, improve efficiency and support ongoing project needs.",
//     image: "https://plus.unsplash.com/premium_photo-1661929223913-e1f444a13422?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wxfHx8ZW58MHx8fHx8", // Door lock
//   }
// ];

const GeneralServices = ({servicesData, heading}) => {
  return (
    <section className="services-section">
      <div className="container">
        
        {/* Header */}
        <div className="section-header">
          <h2 className="main-title">{heading}</h2>
          <p className="sub-text">
            Vulputate vulputate eget cursus nam ultricies mauris, malesuada elementum lacus arcu, sit dolor ipsum, ac felis, egestas vel tortor eget aenean nam nulla est.
          </p>
        </div>

        {/* Grid */}
        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card">
              <div className="image-wrapper">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="card-image" 
                />
              </div>
              <div className="card-content">
                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GeneralServices;