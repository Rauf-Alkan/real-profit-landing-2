
import React from 'react';

export const Workflow: React.FC = () => {
  const steps = [
    { step: "01", title: "Connect Stores", desc: "One-click connection to all your Shopify stores." },
    { step: "02", title: "Upload COGS", desc: "Bulk CSV upload to map costs to every SKU in seconds." },
    { step: "03", title: "Sync Payouts", desc: "We pull actual payout data directly from your gateways." },
    { step: "04", title: "Net Profit", desc: "Calculated at the store level with 100% precision." },
    { step: "05", title: "Optimize", desc: "Scale the winners, cut the losers based on real data." }
  ];

  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">How Real Profit Works</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            A methodology built for operators who value precision over aesthetics.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {steps.map((s, idx) => (
            <div key={idx} className="relative group">
              <div className="mb-6">
                <span className="text-6xl font-black text-neutral-900 group-hover:text-white/10 transition-colors">
                  {s.step}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{s.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{s.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 -right-4 w-8 h-[1px] bg-neutral-800"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
