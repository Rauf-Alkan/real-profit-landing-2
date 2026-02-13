
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-6 px-4 md:px-12 glass-card border-b-0">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-sm"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase">Real Profit</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
          <a href="#problem" className="hover:text-white transition-colors">The Problem</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">Methodology</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
        </nav>
        <a 
          href="#join-waitlist"
          className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-neutral-200 transition-all"
        >
          Join Waitlist
        </a>
      </div>
    </header>
  );
};
