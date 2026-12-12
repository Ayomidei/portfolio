'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Web App & Frontend',
    budget: '$1,000 - $5,000',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result: unknown = await response.json();
      const error =
        typeof result === 'object' &&
        result !== null &&
        'error' in result &&
        typeof result.error === 'string'
          ? result.error
          : 'We could not send your enquiry. Please try again.';
      if (!response.ok) throw new Error(error);

      setStatus('success');
      setFormData({ name: '', email: '', projectType: 'Web App & Frontend', budget: '$1,000 - $5,000', message: '' });
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'We could not send your enquiry. Please try again.');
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
            Whether you need a high-performance React application or an automated workflow, send your project details below.
          </p>

          {status === 'success' ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 space-y-2">
              <i className="fa-solid fa-circle-check text-2xl mb-1" />
              <h3 className="font-bold text-lg text-white">Transmission Successful</h3>
              <p className="text-xs text-slate-300">
                A confirmation email is on its way. I will review your project details and get back to you soon.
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
              {status === 'error' && (
                <p role="alert" className="rounded-xl border border-red-500/30 bg-red-950/40 p-3 text-sm text-red-200">
                  {errorMessage}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-purple-300">Your Name</label>
                  <input
                    type="text"
                    maxLength={100}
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
                    maxLength={254}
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
                    <option value="Full-Stack Web App">Full-Stack Web App</option>
                    <option value="AI Agent & n8n Workflow Automation">AI Agent & n8n Workflow Automation</option>
                    <option value="Custom End-to-End System">Custom End-to-End System</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-purple-300">Estimated Budget</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#110724]/90 border border-purple-500/30 focus:border-purple-400 focus:outline-none text-sm text-white transition cursor-pointer"
                  >
                    <option value="$0 - $500">$0 - $500</option>
                    <option value="$500 - $1,000">$500 - $1,000</option>
                    <option value="$1,000 - $5,000">$1,000 - $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000+">$10,000+</option>
                    <option value="Not Sure Yet">Not Sure Yet</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-purple-300">Project Specifications / Requirements</label>
                <textarea
                  rows={4}
                  maxLength={5000}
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