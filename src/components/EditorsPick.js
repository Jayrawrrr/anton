import React, { useState, useRef } from 'react';
import './EditorsPick.css';
import EP1 from '../images/EP1.png';
import EP2 from '../images/EP2.png';
import EP3 from '../images/EP3.png';
import EP4 from '../images/EP4.png';
import EP5 from '../images/EP5.png';
import EP6 from '../images/EP6.png';

const EditorsPick = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const products = [
    {
      id: 1,
      name: "Demi Bag",
      brand: "DEMI",
      price: "₱5,999.00",
      image: EP1
    },
    {
      id: 2,
      name: "Alyssa Leather Shoulder Bag",
      brand: "DEMI",
      price: "₱6,599.00",
      image: EP2
    },
    {
      id: 3,
      name: "Lottie Shoulder Bag",
      brand: "NEW",
      price: "₱4,999.00",
      image: EP3
    },
    {
      id: 4,
      name: "Alyssa Leather Shoulder Bag",
      brand: "DEMI",
      price: "₱6,599.00",
      image: EP4
    },
    {
      id: 5,
      name: "Malone Duffel Bag",
      brand: "NEW",
      price: "₱6,999.00",
      image: EP5
    },
    {
      id: 6,
      name: "Demi Bag",
      brand: "DEMI",
      price: "₱5,999.00",
      image: EP6
    }
  ];

  const scrollLeft = () => {
    const container = scrollContainerRef.current;
    const scrollAmount = container.clientWidth * 0.8;
    container.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  };

  const scrollRight = () => {
    const container = scrollContainerRef.current;
    const scrollAmount = container.clientWidth * 0.8;
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section className="editors-pick">
      <div className="editors-pick-container">
        <h2 className="section-title">EDITOR'S PICK</h2>
        
        <div className="carousel-wrapper">
          <button className="nav-arrow nav-arrow-left" onClick={scrollLeft}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          
          <div className="products-carousel" ref={scrollContainerRef}>
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} className="ep-image" />
                </div>
                <div className="product-info">
                  <div className="product-brand">{product.brand}</div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-price">{product.price}</div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="nav-arrow nav-arrow-right" onClick={scrollRight}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default EditorsPick;
