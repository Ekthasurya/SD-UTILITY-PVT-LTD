import React from 'react';
import "../style/WhyFStandard.css"
import { FaCloud, FaFileCode, FaPersonBooth } from 'react-icons/fa';
import { PiShieldCheckFill } from "react-icons/pi";

const WhyFStandard = () => {
  return (
    <div className="why-container">
      <section className="why-hero">
        <h1><span className="highlight">Why</span> F Standard?</h1>
        <p>Your Trusted Integrated Facility Management Partner</p>
      </section>

      <section className="why-section">
        <h2>Everything Under Same Hood</h2>
        <p>We combine Soft, Technical, and Specialized services under one management framework. This reduces overhead and ensures seamless coordination.</p>
        <ul>
          <li>Single Point Resource Allocation</li>
          <li>Lower Operating Costs</li>
          <li>Optimized Manpower Utilization</li>
        </ul>
      </section>

      <section className="why-section">
        <h2>Real-Time Operational Data</h2>
        <p>Stay updated with our tech-enabled operations. We believe in transparency and efficiency powered by technology.</p>
        <ul>
          <li>In-House Mobile App for Clients & Supervisors</li>
          <li>Customized In-House Software for Real-Time Updates</li>
          <li>Secure NAS Server Infrastructure</li>
          <li>Technology Partnered with TCS</li>
        </ul>
      </section>

      <section className="why-section">
        <h2>Financial Sustainability</h2>
        <p>Our financial stability ensures consistent service delivery, timely payments, and uninterrupted operations.</p>
        <ul>
          <li>Always on High Capital Surplus</li>
          <li>Backed by Leading Financial Institutions</li>
          <li>Robust Payment Cycle & Vendor Confidence</li>
        </ul>
      </section>

      <section className="why-section">
        <h2>Fast Facilities Acquisition</h2>
        <p>We ensure rapid onboarding and service readiness thanks to our experienced teams and digital integration.</p>
        <ul>
          <li>7-Day Facility Takeover Capability</li>
          <li>Huge Supervisor Surplus</li>
          <li>Digitized Data for Faster Deployment</li>
          <li>Widespread Vendor Network</li>
        </ul>
      </section>

      <section className="trust-icons">
        <div className='iconCover'>
          <div className='iconShow'><FaFileCode /></div>
          <p>Progressive App</p>
        </div>
        <div className='iconCover'>
        <div className='iconShow'><FaCloud/></div>
          <p>AWS Based Cloud</p>
        </div>
        <div className='iconCover'>
        <div className='iconShow'><FaPersonBooth /></div>
          <p>Multi Tenant</p>
        </div>
        <div className='iconCover'>
        <div className='iconShow'><PiShieldCheckFill /></div>
          <p>SOC 2 / ISO 27001</p>
        </div>
      </section>
    </div>
  );
};

export default WhyFStandard;
