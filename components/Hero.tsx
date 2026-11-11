'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const liveLogs = [
  { status: 'SUCCESS', text: 'n8n Webhook received from RavenEdu portal.', time: 'Just now' },
  { status: 'PROCESSING', text: 'OpenAI analyzing guest risk profile for RavenStay...', time: '1s ago' },
  { status: 'DEPLOYED', text: 'New automated invoice generated via Airtable sync.', time: '3s ago' },
  { status: 'ACTIVE', text: 'All backend systems & REST APIs operational.', time: '5s ago' },
];

export default function Hero() {
  const [activeLog, setActiveLog] = useState(0);

  // Cycle through live system logs to simulate active automation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLog((prev) => (prev + 1) % liveLogs.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-[90vh] pt-32 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">
      
      {/* Left Column: Brand Impact & Action */}
      <div className="flex-1 space-y-6 text-center lg:text-left z-10">
        
        {/* Live Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono tracking-wider shadow-inner">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>New Raven Technologies // Studio Active</span>
        </div>

        {/* Dynamic Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
          Automating the <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-300 to-indigo-300 animate-pulse">
            Future of Business
          </span>
        </h1>

        {/* Value Prop */}
        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
          We architect high-performance React web applications, intelligent AI agents, and robust <span className="text-purple-300 font-mono">n8n</span> workflows that completely eliminate manual bottlenecks.
        </p>

        {/* Action Buttons with Glow */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
          <Link
            href="#solutions"
            className="group px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)] transition-all duration-300 hover:scale-105"
          >
            Explore Systems <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#contact"
            className="px-8 py-4 rounded-full bg-[#170E33] hover:bg-purple-950/80 border border-purple-500/30 hover:border-purple-400 text-slate-200 hover:text-white text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-md"
          >
            Initiate Project
          </Link>
        </div>

        {/* Mini Trust Metrics */}
        <div className="grid grid-cols-3 gap-4 pt-8 max-w-md mx-auto lg:mx-0 border-t border-purple-500/10">
          <div>
            <p className="text-2xl font-bold text-white">100%</p>
            <p className="text-xs text-slate-400 font-mono">Responsive UI</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">24/7</p>
            <p className="text-xs text-slate-400 font-mono">Automated Uptime</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">AI + n8n</p>
            <p className="text-xs text-slate-400 font-mono">Orchestration</p>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Live System Log Simulation */}
      <div className="flex-1 relative w-full max-w-lg lg:max-w-none flex items-center justify-center">
        {/* Ambient Back Glow */}
        <div className="absolute w-80 h-80 bg-purple-600/25 rounded-full blur-[120px] pointer-events-none animate-pulse" />

        {/* Terminal Card Frame */}
        <div className="relative z-10 w-full rounded-3xl bg-[#120826]/90 border border-purple-500/30 p-6 shadow-2xl backdrop-blur-2xl space-y-6">
          
          {/* Terminal Top Bar */}
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-slate-400">newraven-core-engine.env</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-950/80 border border-purple-500/30 text-[10px] font-mono text-purple-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              LIVE_STREAM
            </div>
          </div>

          {/* Active Code / System Visualizer Mockup */}
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3.5 rounded-2xl bg-[#0a0414] border border-purple-500/20 space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-[11px]">
                <span>[EXECUTION_ID: #8942-NV]</span>
                <span className="text-purple-400">Node.js / n8n</span>
              </div>
              <p className="text-slate-200 font-semibold tracking-wide">
                &gt; Triggering webhook pipeline &amp; AI evaluation nodes...
              </p>
            </div>

            {/* Dynamic Animated Log Box */}
            <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/25 transition-all duration-500 space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-emerald-400 font-bold">[{liveLogs[activeLog].status}]</span>
                <span className="text-slate-400">{liveLogs[activeLog].time}</span>
              </div>
              <p className="text-slate-300 text-xs">
                {liveLogs[activeLog].text}
              </p>
            </div>
          </div>

          {/* Floating Micro-Badges Inside Terminal */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-purple-500/20 text-center font-mono text-[10px] text-purple-300">
            <div className="p-2 rounded-xl bg-purple-900/20 border border-purple-500/20">
              React / Next.js
            </div>
            <div className="p-2 rounded-xl bg-purple-900/20 border border-purple-500/20">
              n8n Workflows
            </div>
            <div className="p-2 rounded-xl bg-purple-900/20 border border-purple-500/20">
              OpenAI / Claude
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}