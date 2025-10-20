import React, { useState, useRef } from 'react';
import './InstagramSection.css';
import IG1 from '../images/IG1.png';
import IG2 from '../images/IG2.png';
import IG3 from '../images/IG3.png';
import IG4 from '../images/IG4.png';
import IG5 from '../images/IG5.png';

const InstagramSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    const container = scrollContainerRef.current;
    const scrollAmount = container.clientWidth;
    container.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  };

  const scrollRight = () => {
    const container = scrollContainerRef.current;
    const scrollAmount = container.clientWidth;
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section className="instagram-section">
      <div className="instagram-container px-4 md:px-6">
        <h2 className="instagram-title tracking-wide">
          <span className="bold-text">AS SEEN ON</span>
          <br />
          @anton.official Instagram
        </h2>
        
        <div className="instagram-wrapper">
          <button className="nav-arrow nav-arrow-left shadow-sm hover:shadow transition-transform duration-200" onClick={scrollLeft}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          
          <div className="instagram-grid" ref={scrollContainerRef}>
            <div className="instagram-post">
              <div className="post-placeholder">
                <img src={IG1} alt="Instagram 1" className="post-image" />
              </div>
            </div>

            <div className="instagram-post">
              <div className="post-placeholder">
                <img src={IG2} alt="Instagram 2" className="post-image" />
              </div>
            </div>

            <div className="instagram-post">
              <div className="post-placeholder">
                <img src={IG3} alt="Instagram 3" className="post-image" />
              </div>
            </div>

            <div className="instagram-post">
              <div className="post-placeholder">
                <img src={IG4} alt="Instagram 4" className="post-image" />
              </div>
            </div>

            <div className="instagram-post">
              <div className="post-placeholder">
                <img src={IG5} alt="Instagram 5" className="post-image" />
              </div>
            </div>

          </div>
          
          <button className="nav-arrow nav-arrow-right shadow-sm hover:shadow transition-transform duration-200" onClick={scrollRight}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
