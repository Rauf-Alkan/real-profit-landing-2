
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-4 border-t border-neutral-900 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-black rounded-[1px]"></div>
          </div>
          <span className="font-bold tracking-tight text-white uppercase">Real Profit</span>
        </div>
        
        <div className="text-neutral-600 text-sm">
          &copy; {new Date().getFullYear()} Real Profit. All rights reserved. 
          Built for scaling Shopify brands.
        </div>

        <div className="flex gap-6 text-sm font-medium text-neutral-500">
          <a href="#" className="hover:text-white transition-colors">Twitter / X</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};
