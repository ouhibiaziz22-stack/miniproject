import React from 'react'

function About() {
  return (
    <div className="page about">
      <h1>About Us</h1>
      <p>Learn more about our mission, vision, and the team behind this project.</p>

      <div className="about-content">
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>We are committed to providing high-quality products and exceptional service to our customers. Our team works tirelessly to ensure customer satisfaction and innovation.</p>
          
          <h2>Our Vision</h2>
          <p>To be the leading provider of premium products in our industry, known for quality, reliability, and customer-centric approach.</p>
        </div>
        
        <div className="maps-container">
          <h2>Find Us</h2>
          <div className="google-maps">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3198.377!2d10.1658!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd34a5c6b6b6b%3A0x6b6b6b6b6b6b6b6b!2sTunis%2C%20Tunisia!5e0!3m2!1sen!2s!4v1703123456789!5m2!1sen!2s" 
              width="100%" 
              height="300" 
              style={{border: 0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
