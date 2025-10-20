import React from 'react';
import './Hero.css';
import HomePageImage from '../images/HomePage.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background relative">
        <img src={HomePageImage} alt="ANTON Homepage" className="hero-image" />
        <div className="hero-overlay"></div>
        
      </div>
    </section>
  );
};

export default Hero; 