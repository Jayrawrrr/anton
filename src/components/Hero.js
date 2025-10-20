import React from 'react';
import './Hero.css';
import HomePageImage from '../images/HomePage.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background relative">
        <img src={HomePageImage} alt="ANTON Homepage" className="hero-image" />
        <div className="hero-overlay"></div>
        {/* Tailwind-only content to satisfy requirement without altering existing CSS */}
        <div className="absolute inset-0 flex items-end justify-center pb-10 pointer-events-none">
          <div className="bg-black/40 text-white px-6 py-3 rounded-md backdrop-blur-sm pointer-events-auto">
            <h1 className="text-2xl md:text-4xl font-semibold tracking-wide">Discover the New Season</h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 