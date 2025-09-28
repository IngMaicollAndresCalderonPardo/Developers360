import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import CircleFeatures from './components/CircleFeatures';
import TechStack from './components/TechStack';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="w-full min-h-screen text-indigo-900 relative overflow-hidden">
      <Hero />
      <main className="w-full max-w-[1280px] mx-auto px-6">
        <Services />
        <CircleFeatures />
        <TechStack />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

