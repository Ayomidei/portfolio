'use client';

import { useState } from 'react';
import Link from 'next/link';

type CategoryType = 'All' | 'Website Development' | 'Web Apps' | 'Automation Works';

interface Project {
  id: string;
  title: string;
  category: Exclude<CategoryType, 'All'>;
  badge: string;
  summary: string;
  pipeline: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const projectsData: Project[] = [
  // --- WEBSITE DEVELOPMENT ---
  {
    id: 'christ-city-school',
    title: 'Christ City Model Schools Portal',
    category: 'Website Development',
    badge: 'Institutional Web Platform',
    summary: 'Multi-page responsive academic institution website featuring modern UI, interactive student registration, and automated newsletter tracking.',
    pipeline: ['Responsive Frontend', 'Formspree Cloud Endpoint', 'Parent Inquiry Routing', 'Instant Confirmation'],
    techStack: ['HTML5/CSS3', 'JavaScript', 'Formspree', 'Responsive UI'],
    liveUrl: 'https://christcitymodelschools.netlify.app',
  },

  {
    id: 'restaurant-website',
    title: 'Modern Restaurant Website',
    category: 'Website Development',
    badge: 'Custom Frontend',
    summary: 'A responsive restaurant website with an elegant design, online ordering integration, and seamless user experience.',
    pipeline: ['Responsive Design', 'Online Ordering System', 'Payment Gateway Integration', 'Admin Dashboard'],
    techStack: ['HTML5/CSS3', 'JavaScript', 'Stripe API', 'React'],
    liveUrl: 'https://emberandpalm.netlify.app',
  },
  {
    id: 'custom-business-site',
    title: 'High-Converting Brand & Agency Web Presence',
    category: 'Website Development',
    badge: 'Custom Frontend',
    summary: 'Fast, SEO-ready marketing website built with smooth animations, dark-mode glassmorphism, and mobile-first architecture.',
    pipeline: ['Next.js App Router', 'Tailwind Styling', 'Interactive UI Components', 'Edge Deployment'],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
  },

  // --- WEB APPS ---
  {
    id: 'multi-tenant-ledger',
    title: 'Multi-Tenant Utility & Ledger Web App',
    category: 'Web Apps',
    badge: 'Full-Stack Application',
    summary: 'Full-stack billing and asset distribution web application tracking shared utility expenses, tenant balances, and automated ledger calculations.',
    pipeline: ['React Dashboard UI', 'Node.js / Express API', 'MongoDB Atlas Sync', 'Automated Split Logic'],
    techStack: ['Node.js', 'Express', 'MongoDB Atlas', 'React'],
  },

  // --- AUTOMATION WORKS ---
  {
    id: 'raven-edu',
    title: 'Admission Automation',
    category: 'Automation Works',
    badge: 'Web & Webhook Pipeline',
    summary: 'Eliminated manual parent inquiries by connecting frontend application portals directly to automated record routing systems.',
    pipeline: ['Web Form Input', 'Secure Webhook', 'Data Normalization', 'Database & Alerts'],
    techStack: ['React', 'Tailwind', 'n8n', 'Formspree'],
  },
  {
    id: 'raven-stay',
    title: 'AI Risk & Pricing Engine',
    category: 'Automation Works',
    badge: 'AI & Backend Orchestration',
    summary: 'Autonomous property booking evaluation system that scores guest risk profiles and adjusts rental pricing matrices dynamically.',
    pipeline: ['Booking Request', 'Airtable Lookup', 'Gemini / OpenAI Scoring', 'Telegram Dispatch'],
    techStack: ['n8n Engine', 'Airtable', 'Gemini AI', 'Telegram Bot'],
  },
  {
    id: 'raven-ops',
    title: 'Invoicing & Timesheet Hub',
    category: 'Automation Works',
    badge: 'Process Automation',
    summary: 'Converts raw agency work logs and task timelines into verified, audit-ready client invoices without manual spreadsheet crunching.',
    pipeline: ['Task Tracker Sync', 'AI Hour Summarizer', 'Contract Verification', 'PDF Generator'],
    techStack: ['Make.com / n8n', 'OpenAI API', 'Airtable', 'REST APIs'],
  },
];

const categories: CategoryType[] = [
  'All',
  'Website Development',
  'Web Apps',
  'Automation Works',
];

export default function Solutions() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section id="solutions" className="w-full scroll-mt-28 space-y-10">
      {/* Section Header */}
      <div className="w-full space-y-4 border-b border-purple-500/10 pb-8">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/50 px-3.5 py-1 rounded-full border border-purple-500/30">
          Portfolio &amp; Engineered Systems
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Websites, Web Apps &amp; <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-300 to-indigo-300">
              Automation Pipelines
            </span>
          </h2>
          <p className="text-slate-400 text-sm max-w-md leading-relaxed">
            Explore live client websites, full-stack applications, and autonomous AI workflows built to scale business operations.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 pt-4">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] border border-purple-400/50'
                    : 'bg-[#140C29]/80 text-slate-300 border border-purple-500/20 hover:border-purple-400/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div
        role="region"
        aria-label="Project cards"
        tabIndex={0}
        className="flex w-full snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
      >
        {filteredProjects.map((item) => (
          <div
            key={item.id}
            className="w-[85%] max-w-sm shrink-0 snap-start rounded-3xl bg-[#140C29]/80 backdrop-blur-md border border-purple-500/20 p-7 flex flex-col justify-between group hover:border-purple-400/50 hover:shadow-[0_15px_30px_rgba(168,85,247,0.15)] transition-all duration-300 hover:-translate-y-1 lg:w-auto lg:max-w-none"
          >
            <div className="space-y-5">
              {/* Category & Badge */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {item.category}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {item.badge}
                </span>
              </div>

              {/* Title & Summary */}
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {item.summary}
                </p>
              </div>

              {/* Visual Data Flow / Architecture Box */}
              <div className="p-4 rounded-2xl bg-[#0e0720] border border-purple-500/20 space-y-2">
                <div className="text-[10px] font-mono text-purple-400 tracking-wider uppercase mb-1">
                  {item.category === 'Automation Works' ? 'System Data Flow:' : 'Architecture Stack:'}
                </div>
                <div className="flex flex-col space-y-1.5 font-mono text-[11px] text-slate-300">
                  {item.pipeline.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-purple-500">↳</span>
                      <span className="bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/10 w-full">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack & Action Links */}
            <div className="pt-6 mt-6 border-t border-purple-500/15 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {item.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-purple-950/40 text-purple-200 border border-purple-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Conditional Action Links: Visit Live Site vs Request Breakdown */}
              <div className="flex items-center justify-between pt-1">
                {item.liveUrl && item.liveUrl !== '#' ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition"
                  >
                    <span>Visit Live Website</span>
                    <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
                  </a>
                ) : (
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-purple-400 hover:text-purple-300 transition"
                  >
                    <span>Request Architecture Breakdown</span>
                    <i className="fa-solid fa-arrow-right text-[10px]" />
                  </Link>
                )}

                {item.githubUrl && item.githubUrl !== '#' && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-slate-400 hover:text-white transition"
                  >
                    <i className="fa-brands fa-github mr-1" /> Source
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}