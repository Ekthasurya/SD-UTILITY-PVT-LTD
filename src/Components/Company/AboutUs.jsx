import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-wrapper">
      
      {/* Top Hero Section */}
      <div className="about-hero">
        <h1 className="hero-title">About us</h1>
      </div>

      {/* Bottom Content Section */}
      <section className="about-content">
        <div className="container">
          <div className="grid-layout">
            
            {/* Column 1: Heading & Badge */}
            <div className="col-heading">
              <div className="badge">
                <span className="dot"></span>
                ABOUT US
                <span className="dot"></span>
              </div>
              
              <h2 className="main-heading">
                <span className="text-red">Introduction</span> To Best <br />
                Digital Agency!
              </h2>
            </div>

            {/* Column 2: Text Block 1 */}
            <div className="col-text">
              <p>
                Harum quisquam amet debitis pariatur quas? Nemo excepturi 
                duis minim nostrud officiis dolorem fugit itaque, fugiat 
                excepturi modi, porta.
              </p>
            </div>

            {/* Column 3: Text Block 2 */}
            {/* <div className="col-text">
              <p>
                Odio velit, odit, est, euismod aliquid luctus pharetra vero, 
                condimentum, nostrum mi venenatis, mollit odio mi, unde 
                semper adipiscing aut..
              </p>
            </div> */}

          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;