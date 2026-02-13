
import React from 'react';
import { X, Check } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Built for Truth</h2>
          <p className="text-neutral-400">Comparing the standard options for Shopify operators.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className="py-6 text-neutral-400 font-medium">Feature</th>
                <th className="py-6 text-neutral-400 font-medium px-4">Spreadsheets</th>
                <th className="py-6 text-neutral-400 font-medium px-4">Shopify Analytics</th>
                <th className="py-6 text-white font-bold px-4">Real Profit</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              {[
                { label: "Automatic Sync", spreadsheet: false, shopify: true, rp: true },
                { label: "Payout-Based Logic", spreadsheet: false, shopify: false, rp: true },
                { label: "Multi-Store View", spreadsheet: "Manual", shopify: false, rp: true },
                { label: "Bulk COGS Management", spreadsheet: true, shopify: "Limited", rp: true },
                { label: "Real-time Profitability", spreadsheet: false, shopify: false, rp: true },
                { label: "No Manual Entry Errors", spreadsheet: false, shopify: true, rp: true }
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-neutral-900 group">
                  <td className="py-6 font-medium text-neutral-300 group-hover:text-white transition-colors">{row.label}</td>
                  <td className="py-6 px-4">
                    {row.spreadsheet === true ? <Check className="w-5 h-5 text-emerald-500" /> : row.spreadsheet === false ? <X className="w-5 h-5 text-neutral-700" /> : <span className="text-neutral-600 text-xs uppercase font-bold">{row.spreadsheet}</span>}
                  </td>
                  <td className="py-6 px-4">
                    {row.shopify === true ? <Check className="w-5 h-5 text-emerald-500" /> : row.shopify === false ? <X className="w-5 h-5 text-neutral-700" /> : <span className="text-neutral-600 text-xs uppercase font-bold">{row.shopify}</span>}
                  </td>
                  <td className="py-6 px-4">
                    <Check className="w-6 h-6 text-white bg-emerald-500 rounded-full p-1" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
