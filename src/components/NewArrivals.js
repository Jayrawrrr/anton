import React from 'react';
import './NewArrivals.css';
import Image1 from '../images/1.png';
import Image2 from '../images/2.png';
import Image3 from '../images/3.png';

const NewArrivals = () => {
  return (
    <section className="new-arrivals">
      <div className="new-arrivals-container">
        <h2 className="section-title">SHOP NEW ARRIVALS</h2>
        
        <div className="products-grid">
          <div className="product-item">
            <img src={Image1} alt="New Arrival Product 1" className="product-image" />
          </div>
          <div className="product-item">
            <img src={Image2} alt="New Arrival Product 2" className="product-image" />
          </div>
          <div className="product-item">
            <img src={Image3} alt="New Arrival Product 3" className="product-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
