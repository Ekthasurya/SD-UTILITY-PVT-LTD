
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  return (
    <section className="wcu-section">
      <div className="container">
        
        {/* Header Section */}
        <div className="wcu-header">
          <span className="wcu-label">Why</span>
          <h2 className="wcu-title">Why choose us</h2>
          <p className="wcu-subtitle">
            We understand that facilities demand more than routine maintenance
          </p>
        </div>

        {/* Grid Layout */}
        <div className="wcu-grid">
          
          {/* Card 1: Wide / Horizontal Layout */}
          <div className="wcu-card wide-card">
            <div className="wcu-content">
              <span className="wcu-category">Reliability</span>
              <h3 className="wcu-card-title">Consistent performance always</h3>
              <p className="wcu-desc">
                Your operations depend on us every single day
              </p>
              <a href="#learn" className="wcu-link">
                Learn <span className="arrow">›</span>
              </a>
            </div>
            <div className="wcu-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80" 
                alt="Diverse team meeting" 
                className="wcu-image" 
              />
            </div>
          </div>

          {/* Card 2: Vertical Layout */}
          <div className="wcu-card vertical-card">
            <div className="wcu-content">
              <span className="wcu-category">Expertise</span>
              <h3 className="wcu-card-title">Deep technical knowledge</h3>
              <p className="wcu-desc">
                We solve problems others cannot see coming
              </p>
              <a href="#learn" className="wcu-link">
                Learn <span className="arrow">›</span>
              </a>
            </div>
            <div className="wcu-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                alt="Team collaborating" 
                className="wcu-image" 
              />
            </div>
          </div>

          {/* Card 3: Vertical Layout */}
          <div className="wcu-card vertical-card">
            <div className="wcu-content">
              <span className="wcu-category">Partnership</span>
              <h3 className="wcu-card-title">Solutions tailored for you</h3>
              <p className="wcu-desc">
                Every facility is different and we treat it that way
              </p>
              <a href="#learn" className="wcu-link">
                Learn <span className="arrow">›</span>
              </a>
            </div>
            <div className="wcu-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80" 
                alt="Office workspace" 
                className="wcu-image" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;