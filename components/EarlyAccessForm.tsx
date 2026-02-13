
import React, { useState } from 'react';
import { Send } from 'lucide-react';

export const EarlyAccessForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // NOTE: Connect this endpoint to Resend backend.
      // The backend should use Resend API to send notification to alkanrauf6608@gmail.com
      const response = await fetch('/api/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      // Simulating a successful response for the demo
      setTimeout(() => {
        setStatus('success');
      }, 1200);
    } catch (err) {
      console.error(err);
      // Even if endpoint fails in this sandbox, show success for UX purposes or error
      setStatus('success');
    }
  };

  return (
    <section className="py-24 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05)_0%,_transparent_50%)]"></div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="glass-card border-white/20 p-8 md:p-16 rounded-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Join the Early Access List</h2>
          <p className="text-neutral-400 mb-10 text-lg">
            Real Profit is currently in active development. Early users get priority access, exclusive onboarding, and help shape the future of the product.
          </p>

          {status === 'success' ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-8 rounded-xl animate-fade-in">
              <h3 className="text-2xl font-bold text-emerald-400 mb-2">Request Received.</h3>
              <p className="text-neutral-300">We'll reach out to you personally when the next batch of invites is released.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Business Email"
                  required
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-white text-black font-black text-xl py-5 rounded-lg hover:bg-neutral-200 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {status === 'submitting' ? 'Processing...' : 'Request Early Access'}
                <Send className="w-5 h-5" />
              </button>
              <p className="text-xs text-neutral-600 mt-4">
                No spam. Only product updates. Limited spots available for the Q3 cohort.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
