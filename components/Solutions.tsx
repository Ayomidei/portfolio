import Link from 'next/link';

interface Solution {
  id: string;
  title: string;
  badge: string;
  summary: string;
  pipeline: string[];
  techStack: string[];
}

const solutionsData: Solution[] = [
  {
    id: 'raven-edu',
    title: 'RavenEdu Admission Automation',
    badge: 'Web & Webhook Pipeline',
    summary: 'Eliminated manual parent inquiries by connecting frontend application portals directly to automated record routing systems.',
    pipeline: ['Web Form Input', 'Secure Webhook', 'Data Normalization', 'Database & Alerts'],
    techStack: ['React', 'Tailwind', 'n8n', 'Formspree'],
  },
  {
    id: 'raven-stay',
    title: 'RavenStay AI Risk & Pricing Engine',
    badge: 'AI & Backend Orchestration',
    summary: 'Autonomous property booking evaluation system that scores guest risk profiles and adjusts rental pricing matrices dynamically.',
    pipeline: ['Booking Request', 'Airtable Lookup', 'OpenAI Risk Scoring', 'Telegram Dispatch'],
    techStack: ['n8n Engine', 'Airtable', 'OpenAI API', 'Telegram Bot'],
  },
  {
    id: 'raven-ops',
    title: 'RavenOps Invoicing & Timesheet Hub',
    badge: 'Process Automation',
    summary: 'Converts raw agency work logs and task timelines into verified, audit-ready client invoices without manual spreadsheet crunching.',
    pipeline: ['Task Tracker Sync', 'AI Hour Summarizer', 'Contract Verification', 'PDF Generator'],
    techStack: ['Make.com / n8n', 'OpenAI API', 'Airtable', 'REST APIs'],
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="w-full scroll-mt-28 space-y-12">
      {/* Section Header - Full Width Grid Layout to prevent left squishing */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-purple-500/10 pb-8">
        <div className="lg:col-span-8 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/50 px-3.5 py-1 rounded-full border border-purple-500/30">
            Engineered Systems
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Backend Architecture &amp; <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-300 to-indigo-300">
              Automation Pipelines
            </span>
          </h2>
        </div>
        <div className="lg:col-span-4">
          <p className="text-slate-400 text-sm leading-relaxed">
            Visualizing the hidden logic blocks, webhooks, and AI pipelines that power automated business operations.
          </p>
        </div>
      </div>

      {/* Solutions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
        {solutionsData.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-[#140C29]/80 backdrop-blur-md border border-purple-500/20 p-7 flex flex-col justify-between group hover:border-purple-400/50 hover:shadow-[0_15px_30px_rgba(168,85,247,0.15)] transition-all duration-300 hover:-translate-y-1"
          >
            <div className="space-y-5">
              {/* Badge */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {item.badge}
                </span>
                <span className="w-2 h-2 rounded-full bg-purple-400 group-hover:scale-125 transition-transform" />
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

              {/* Visual Data Flow Pipeline Box */}
              <div className="p-4 rounded-2xl bg-[#0e0720] border border-purple-500/20 space-y-2">
                <div className="text-[10px] font-mono text-purple-400 tracking-wider uppercase mb-1">
                  System Data Flow:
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

            {/* Tech Stack & Action */}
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
              
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-semibold text-purple-400 hover:text-purple-300 transition"
              >
                <span>Request Architecture Breakdown</span>
                <i className="fa-solid fa-arrow-right text-[10px]" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}