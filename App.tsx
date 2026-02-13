
import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Workflow } from './components/Workflow';
import { Features } from './components/Features';
import { Comparison } from './components/Comparison';
import { Vision } from './components/Vision';
import { EarlyAccessForm } from './components/EarlyAccessForm';
import { FAQ } from './components/FAQ';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-white selection:text-black">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Workflow />
        <Features />
        <Comparison />
        <Vision />
        <div id="join-waitlist">
          <EarlyAccessForm />
        </div>
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;
