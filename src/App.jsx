import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandTabs from './components/BrandTabs';
import HardwareShowcase from './components/HardwareShowcase';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <BrandTabs />
        <HardwareShowcase />
      </main>
      <Footer />
    </div>
  );
}

export default App;
