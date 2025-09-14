import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MonasteryShowcase from './components/MonasteryShowcase';
import CulturalHeritage from './components/CulturalHeritage';
import TourPlanning from './components/TourPlanning';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <MonasteryShowcase />
      <CulturalHeritage />
      <TourPlanning />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;