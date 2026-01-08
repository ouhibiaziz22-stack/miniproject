import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'

function Contact() {
  return (
    <div className="page contact">
      <h1>Contact</h1>
      <div className="contact-info">
        <h2>Phone: +216 7632767417</h2>
        <div className="social-links">
          <h3>Follow us on social media:</h3>
          <p><a href="https://facebook.com/PRODUCT-TN" target="_blank"><FontAwesomeIcon icon={faFacebook} /> PRODUCT-TN</a></p>
          <p><a href="https://instagram.com/PRODUCT-TN02" target="_blank" ><FontAwesomeIcon icon={faInstagram} /> PRODUCT-TN02</a></p>
          <p><a href="https://twitter.com/PRODUCTTN20" target="_blank" ><FontAwesomeIcon icon={faTwitter} /> PRODUCTTN20</a></p>
        </div>
      </div>
    </div>
  )
}

export default Contact
