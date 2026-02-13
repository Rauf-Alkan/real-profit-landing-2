
import React from 'react';
import { AlertCircle, TrendingDown, Layers, Clock, ShieldAlert } from 'lucide-react';

export const Problem: React.FC = () => {
  const problems = [
    {
      icon: <TrendingDown className="w-6 h-6 text-red-500" />,
      title: "Revenue is not Profit",
      description: "Shopify's high-level dashboard shows gross sales, ignoring the invisible drag of refunds, hidden fees, and varying payout schedules."
    },
    {
      icon: <Clock className="w-6 h-6 text-red-500" />,
      title: "Payout Timing Gap",
      description: "Traditional dashboards track sales as they happen. We track when the cash actually hits your bank, matching real-world liquidity."
    },
    {
      icon: <Layers className="w-6 h-6 text-red-500" />,
      title: "Multi-Store Blindness",
      description: "Flipping between tabs to manually calculate cross-store profitability is a recipe for error and missed insights."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-red-500" />,
      title: "Spreadsheet Collapse",
      description: "Manual COGS tracking in Excel falls apart as you scale. One broken formula and you're making decisions based on fiction."
    }
  ];

  return (
    <section id="problem" className="py-24 px-4 bg-neutral-950/50 border-y border-neutral-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
              Revenue is a <span className="text-red-500">vanity metric</span>.
            </h2>
            <p className="text-lg text-neutral-400 mb-8 leading-relaxed">
              Ecommerce founders are flying blind. We celebrate high revenue days while ignoring the fact that our bank account isn't growing at the same rate. 
            </p>
            <div className="p-6 glass-card rounded-xl border-red-500/20">
              <div className="flex gap-4 items-start">
                <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
                <p className="text-neutral-300 font-medium">
                  "Most Shopify stores die not because of low sales, but because the founder didn't realize they were losing money on every order until it was too late."
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-8">
            {problems.map((p, idx) => (
              <div key={idx} className="flex gap-5">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-red-500/5 border border-red-500/20 flex items-center justify-center">
                  {p.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">{p.title}</h3>
                  <p className="text-neutral-500 leading-relaxed">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
