
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "How is this different from Shopify analytics?",
      a: "Shopify analytics focus on sales and conversion events. Real Profit focuses on bank-level reality. We account for actual payout timing, merchant gateway fees, and COGS to show what you actually took home, not just what you sold."
    },
    {
      q: "Does this replace accounting software?",
      a: "No. Real Profit is an operational tool for daily decision-making. Keep your Xero or QuickBooks for taxes; use Real Profit to decide which products to scale and how much cash flow you actually have today."
    },
    {
      q: "Is this built for multi-store brands?",
      a: "Yes. In fact, it's optimized for it. You can aggregate all your stores into a single dashboard while still being able to drill down into the performance of individual stores."
    },
    {
      q: "How does payout-based profit calculation work?",
      a: "Instead of assuming a sale is money in the bank, we sync with your Shopify Payouts data. This matches the revenue with the exact fees and refunds that were applied by the gateway, providing a 1:1 match with your bank deposits."
    },
    {
      q: "When will early access begin?",
      a: "We are onboarding our first cohort of 50 users in Q3. Sign up for the waitlist to receive your invitation based on your position in line."
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 px-4 bg-neutral-950/20">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-12 text-center">Common Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-neutral-900 pb-4">
              <button
                className="w-full flex justify-between items-center py-4 text-left group"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="text-lg font-bold group-hover:text-white transition-colors">{faq.q}</span>
                {openIdx === idx ? <Minus className="w-5 h-5 text-neutral-500" /> : <Plus className="w-5 h-5 text-neutral-500" />}
              </button>
              {openIdx === idx && (
                <div className="pb-4 text-neutral-500 leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
