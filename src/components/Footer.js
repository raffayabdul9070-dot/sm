import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>SM Sales</h3>
          <p>Timeless elegance for the modern woman. Discover curated collections that celebrate your unique style.</p>
          <div className="social-links">
            <div className="social-icon">f</div>
            <div className="social-icon">i</div>
            <div className="social-icon">p</div>
            <div className="social-icon">t</div>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Shop</h3>
          <a>New Arrivals</a>
          <a>Dresses</a>
          <a>Tops & Blouses</a>
          <a>Outerwear</a>
          <a>Sale</a>
        </div>
        
        <div className="footer-section">
          <h3>Customer Service</h3>
          <a>Contact Us</a>
          <a>Shipping & Returns</a>
          <a>Size Guide</a>
          <a>FAQs</a>
          <a>Track Order</a>
        </div>
        
        <div className="footer-section">
          <h3>Company</h3>
          <a>About Us</a>
          <a>Careers</a>
          <a>Sustainability</a>
          <a>Privacy Policy</a>
          <a>Terms & Conditions</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 SM Sales. All rights reserved. Crafted with elegance and passion.</p>
      </div>
    </footer>
  );
}

export default Footer;
