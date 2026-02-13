
import React from 'react';
import { LayoutGrid, BarChart3, Receipt, Upload, MousePointer2 } from 'lucide-react';

export const Features: React.FC = () => {
  const features = [
    {
      icon: <LayoutGrid className="w-8 h-8" />,
      title: "Multi-Store Dashboard",
      benefit: "See all stores in one unified profit view. No more logging in and out of different stores to understand your total performance."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Store Detail Page",
      benefit: "Drill down into individual store performance. Identify which products or regions are dragging down your overall margin."
    },
    {
      icon: <Receipt className="w-8 h-8" />,
      title: "Payout-Based Profit",
      benefit: "Track profit based on actual payouts, not estimates. Includes gateway fees and adjustments that generic apps miss."
    },
    {
      icon: <Upload className="w-8 h-8" />,
      title: "Bulk COGS Upload",
      benefit: "Upload hundreds of product costs in seconds. Our mapping engine handles SKU complexity so you don't have to."
    },
    {
      icon: <MousePointer2 className="w-8 h-8" />,
      title: "Clean Operator UI",
      benefit: "No accounting complexity. Just clarity. Built for the busy founder who needs to make decisions in 30 seconds or less."
    }
  ];

  return (
    <section id="features" className="py-24 px-4 bg-neutral-950/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 flex flex-col justify-center">
            <h2 className="text-4xl font-extrabold mb-6 leading-tight">Built for scale,<br /> engineered for clarity.</h2>
            <p className="text-neutral-400 mb-8">
              Real Profit replaces the noise of dozens of apps and spreadsheets with a single source of truth for your business health.
            </p>
          </div>
          {features.map((f, idx) => (
            <div key={idx} className="p-8 glass-card rounded-2xl border-neutral-800/50 hover:border-neutral-700 transition-all">
              <div className="w-12 h-12 bg-white text-black rounded-lg flex items-center justify-center mb-6">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-neutral-500 leading-relaxed text-sm">
                {f.benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
