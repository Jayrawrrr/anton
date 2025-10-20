import React from 'react';
import './NavigationSidebar.css';
import SB1 from '../images/SB1.png';
import SB2 from '../images/SB2.png';
import SB3 from '../images/SB3.png';

const NavigationSidebar = ({ isOpen, onClose }) => {
  return (
    <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`}>
      <div className="sidebar">
        <div className="sidebar-header">
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
          <div className="category-tabs">
            <button className="tab active">WOMEN</button>
            <button className="tab">MEN</button>
            <button className="tab">UNISEX</button>
          </div>
        </div>

        <div className="product-previews">
          <div className="preview-item">
            <div className="preview-image">
              <img src={SB1} alt="TTE" className="preview-img" />
            </div>
            <span className="preview-label">TTE</span>
          </div>
          <div className="preview-item">
            <div className="preview-image">
              <img src={SB2} alt="NEW IN" className="preview-img" />
            </div>
            <span className="preview-label">NEW IN</span>
          </div>
          <div className="preview-item">
            <div className="preview-image">
              <img src={SB3} alt="ARI" className="preview-img" />
            </div>
            <span className="preview-label">ARI</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-list">
            <li><a href="#" className="nav-link">NEW ARRIVALS</a></li>
            <li><a href="#" className="nav-link">MUST-HAVES</a></li>
            <li><a href="#" className="nav-link">SHOES <span className="arrow">→</span></a></li>
            <li><a href="#" className="nav-link">BAGS <span className="arrow">→</span></a></li>
            <li><a href="#" className="nav-link">ACCESSORIES <span className="arrow">→</span></a></li>
            <li><a href="#" className="nav-link">GIFT GUIDE</a></li>
            <li><a href="#" className="nav-link">ESSENTIALS <span className="arrow">→</span></a></li>
            <li><a href="#" className="nav-link">THE JOURNAL</a></li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default NavigationSidebar; 