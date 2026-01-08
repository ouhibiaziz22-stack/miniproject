import React from 'react'

function Home() {
  return (
    <div className="page home">
      <h1>Welcome Home</h1>
      <p>Discover our amazing products and services. Explore our collection and get in touch with us!</p>
      <div className="home-features">
        <div className="feature">
          <h3>Quality Products</h3>
          <p>We offer only the best quality products for our customers.</p>
        </div>
        <div className="feature">
          <h3>Fast Delivery</h3>
          <p>Quick and reliable delivery to your doorstep.</p>
        </div>
        <div className="feature">
          <h3>24/7 Support</h3>
          <p>Our customer support team is always ready to help.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
