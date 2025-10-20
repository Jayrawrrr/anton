import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import SaleBanner from './components/SaleBanner';
import NewArrivals from './components/NewArrivals';
import InstagramSection from './components/InstagramSection';
import AntonJournal from './components/AntonJournal';
import EditorsPick from './components/EditorsPick';
import NavigationSidebar from './components/NavigationSidebar';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="App">
      <div className="hero-section">
        <Header toggleSidebar={toggleSidebar} />
        <Hero />
      </div>
      <div className="main-content">
        <SaleBanner />
        <NewArrivals />
        <InstagramSection />
        <AntonJournal />
        <EditorsPick />
        {/* Future content will go here */}
      </div>
      <NavigationSidebar isOpen={sidebarOpen} onClose={closeSidebar} />
    </div>
  );
}

export default App;
