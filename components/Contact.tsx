'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Web App & Frontend',
    budget: '$1k - $5k',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // Replace this URL with your active n8n webhook production URL (e.g., https://n8n.newraventech.com/webhook/...)
      const webhookUrl = 'https://your-n8n-instance.com/webhook/newraven-contact';

      // Simulating webhook dispatch or actual fetch:
      // const response = await fetch(webhookUrl, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });

      // Simulated network delay for smooth UX feedback
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus('success');
      setFormData({ name: '', email: '', projectType: 'Web App & Frontend', budget: '$1k - $5k', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="w-full scroll-mt-28 space-y-12">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#180E38] to-[#100826] border border-purple-500/30 p-8 sm:p-12 shadow-2xl">
        
        {/* Glow accents */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-600/20 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-fuchsia-600/20 rounded-full blur-[90px] pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/60 px-3.5 py-1 rounded-full border border-purple-500/30">
            Initiate Collaboration
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Have a Project in Mind? <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-300">
              Let’s Architect It Together
            </span>
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Whether you need a high-performance React application or a fully automated n8n and AI pipeline, drop your specs below to trigger our intake queue.
          </p>

          {status === 'success' ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 space-y-2">
              <i className="fa-solid fa-circle-check text-2xl mb-1" />
              <h3 className="font-bold text-lg text-white">Transmission Successful</h3>
              <p className="text-xs text-slate-300">
                Your specifications have been routed through our webhook pipeline. We will review your scope and get back to you shortly.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 px-6 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pt-4 space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-purple-300">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Connor"
                    className="w-full px-4 py-3 rounded-2xl bg-[#110724]/90 border border-purple-500/30 focus:border-purple-400 focus:outline-none text-sm text-white placeholder:text-slate-600 transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-purple-300">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@cyberspace.com"
                    className="w-full px-4 py-3 rounded-2xl bg-[#110724]/90 border border-purple-500/30 focus:border-purple-400 focus:outline-none text-sm text-white placeholder:text-slate-600 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-purple-300">Solution Scope</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#110724]/90 border border-purple-500/30 focus:border-purple-400 focus:outline-none text-sm text-white transition cursor-pointer"
                  >
                    <option value="Web App & Frontend">Full-Stack Web App (React / Next.js)</option>
                    <option value="AI & n8n Automation">AI Agent & n8n Workflow Automation</option>
                    <option value="End-to-End System">Custom End-to-End System</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-purple-300">Estimated Budget</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#110724]/90 border border-purple-500/30 focus:border-purple-400 focus:outline-none text-sm text-white transition cursor-pointer"
                  >
                    <option value="$0 - $1k">$0 - $500</option>
                    <option value="$500 - $1k">$500 - $1,000</option>
                    <option value="$1k - $5k">$1,000 - $5,000</option>
                    <option value="$5k - $10k">$5,000 - $10,000</option>
                    <option value="$10k+">$10,000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-purple-300">Project Specifications / Requirements</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your current bottleneck, manual tasks to automate, or web app requirements..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#110724]/90 border border-purple-500/30 focus:border-purple-400 focus:outline-none text-sm text-white placeholder:text-slate-600 transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-[1.01] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <i className="fa-solid fa-spinner animate-spin text-sm" />
                    <span>Dispatching to Webhook...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Project Scope</span>
                    <i className="fa-solid fa-paper-plane text-xs" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}