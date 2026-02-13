
import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-44 pb-24 px-4 overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05)_0%,_transparent_70%)] pointer-events-none -z-10"></div>
      
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-medium text-neutral-400 mb-8 animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
          Now accepting early access requests for Q3
        </div>
        
        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-8 gradient-text leading-[1.1]">
          Stop tracking revenue.<br />
          Start tracking real profit.
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          See your true net profit based on actual Shopify payouts, not misleading revenue estimates. Engineered for scaling multi-store operators.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <a 
            href="#join-waitlist"
            className="w-full sm:w-auto px-8 py-4 bg-white text-black text-lg font-bold rounded-lg hover:bg-neutral-200 transition-all flex items-center justify-center gap-2"
          >
            Join Early Access
            <ChevronRight className="w-5 h-5" />
          </a>
          <a 
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-4 bg-neutral-900 text-white text-lg font-bold border border-neutral-800 rounded-lg hover:bg-neutral-800 transition-all"
          >
            See How It Works
          </a>
        </div>
        
        <p className="text-sm text-neutral-500 italic">
          Early access is limited to serious Shopify operators.
        </p>

        {/* Mockup Placeholder */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10"></div>
          <div className="glass-card rounded-2xl p-4 md:p-8 transform perspective-1000 rotate-x-5 shadow-2xl">
            <div className="aspect-[16/9] w-full bg-neutral-900 rounded-lg overflow-hidden flex flex-col">
              <div className="h-10 bg-neutral-800 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-neutral-700"></div>
                <div className="w-3 h-3 rounded-full bg-neutral-700"></div>
                <div className="w-3 h-3 rounded-full bg-neutral-700"></div>
              </div>
              <div className="flex-1 p-6 grid grid-cols-12 gap-6">
                <div className="col-span-3 space-y-4">
                  <div className="h-6 w-full bg-neutral-800 rounded"></div>
                  <div className="h-4 w-3/4 bg-neutral-800/50 rounded"></div>
                  <div className="h-4 w-1/2 bg-neutral-800/50 rounded"></div>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-6">
                  <div className="h-32 bg-neutral-800/30 rounded-lg border border-neutral-800"></div>
                  <div className="h-32 bg-neutral-800/30 rounded-lg border border-neutral-800"></div>
                  <div className="h-32 bg-neutral-800/30 rounded-lg border border-neutral-800"></div>
                  <div className="col-span-3 h-64 bg-neutral-800/30 rounded-lg border border-neutral-800"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
