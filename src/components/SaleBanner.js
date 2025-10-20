import React from 'react';
import './SaleBanner.css';
import SaleLogo from '../images/SaleLogo.png';

const SaleBanner = () => {
  return (
    <div className="sale-banner">
      <div className="banner-content px-4 md:px-6">
        {/* Left side - Limited Time Deal text */}
        <div className="deal-text">
          <h2 className="limited-time">LIMITED TIME DEAL</h2>
          <p className="deal-description">30% off 'Limited Time Deal' items</p>
        </div>

        {/* Center - Sale Logo */}
        <div className="sale-logo-container">
          <img src={SaleLogo} alt="SALE" className="sale-logo" />
        </div>

        {/* Right side - Shop buttons */}
        <div className="shop-buttons gap-3 md:gap-4">
          <button className="shop-btn shop-women inline-flex items-center justify-center shadow-sm hover:shadow transition-colors duration-200">
            Shop Women
          </button>
          <button className="shop-btn shop-men inline-flex items-center justify-center shadow-sm hover:shadow transition-colors duration-200">
            Shop Men
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaleBanner;
