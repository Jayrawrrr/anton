import React from 'react';
import './AntonJournal.css';
import JN1 from '../images/JN1.png';
import JN2 from '../images/JN2.png';
import JN3 from '../images/JN3.png';

const AntonJournal = () => {
  return (
    <section className="anton-journal">
      <div className="journal-container">
        <h2 className="journal-title">ANTON JOURNAL</h2>
        
        <div className="journal-layout">
          {/* Main Left Section - NEW JOURNEY */}
          <article className="main-article">
            <div className="article-image">
              <div className="image-placeholder main-image">
                <img src={JN1} alt="Journal main" className="journal-image" />
              </div>
            </div>
            <div className="article-content">
              <h3 className="article-title">NEW JOURNEY</h3>
              <p className="article-text">
                Jessica Anton's venture into sustainable luxury leather goods represents an earth-friendly approach 
                through ethical craftsmanship and innovative materials like plant-based leathers, recycled components, 
                and low-impact dyes. Her collections reflect timeless style, conscious respect for the planet, and 
                responsible sourcing.
              </p>
            </div>
          </article>

          {/* Right Side - Two Smaller Articles */}
          <div className="side-articles">
            {/* ENHANCE - EMBRACE */}
            <article className="side-article">
              <div className="article-image">
                <div className="image-placeholder side-image">
                  <img src={JN2} alt="Journal side 1" className="journal-image" />
                </div>
              </div>
              <div className="article-content">
                <h3 className="article-title">ENHANCE - EMBRACE</h3>
                <p className="article-text">
                  Luxury leather bags are the pinnacle of timeless elegance, crafted with precision from fine materials 
                  for beauty and durability. Artisanal skill blends classic design with modern sophistication, featuring 
                  rich textures, meticulous stitching, and refined finishes that offer functionality, prestige, and individuality.
                </p>
              </div>
            </article>

            {/* ART OF MOTION */}
            <article className="side-article">
              <div className="article-image">
                <div className="image-placeholder side-image">
                  <img src={JN3} alt="Journal side 2" className="journal-image" />
                </div>
              </div>
              <div className="article-content">
                <h3 className="article-title">ART OF MOTION</h3>
                <p className="article-text">
                  Luxury leather bags are expressions of artistry and enduring style, crafted from premium hides with 
                  meticulous attention to detail. They represent a harmonious blend of elegance and practicality, 
                  elevating any ensemble with timeless charm and sophisticated presence.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AntonJournal;
