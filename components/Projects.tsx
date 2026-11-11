import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
}

const projects: Project[] = [
  {
    id: 'school-web-automation',
    title: 'School Web & Automated Admission Pipeline',
    category: 'Web Dev & Webhook Automation',
    description: 'A multi-page responsive web application integrated with backend webhooks for automated admissions, form processing, and operational reporting.',
    problem: 'Admissions inquiries and parent applications were processed manually, causing slow response times and data entry bottlenecks.',
    solution: 'Designed a fast, modern school portal with custom web hooks (n8n/Formspree) that automatically parses prospective student details, routes records to Google Sheets/Airtable, and triggers email notifications.',
    tags: ['HTML5/CSS3', 'Tailwind CSS', 'JavaScript', 'n8n', 'Formspree'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'rental-risk-pricing-engine',
    title: 'Short-Term Rental Dynamic Pricing & Risk Screening Engine',
    category: 'AI & Backend Automation',
    description: 'An AI-powered risk evaluation and dynamic pricing backend engine built for multi-property short-term rental operators.',
    problem: 'Manual guest screening and static room pricing led to revenue loss and high risk of unverified property bookings.',
    solution: 'Built an automated pipeline utilizing Airtable for structured relational data, n8n orchestration workflows for multi-step AI guest-risk evaluation, and Telegram bot triggers for instant operational alerts.',
    tags: ['n8n Engine', 'Airtable DB', 'REST APIs', 'Telegram Bot', 'AI Prompting'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'agency-timesheet-invoicing',
    title: 'Automated Agency Timesheet & Invoice Generator',
    category: 'AI & Data Integration',
    description: 'An automated reporting and invoice generation platform that turns raw operational hours into verified client invoices.',
    problem: 'Manual tracking of weekly work logs and cross-referencing timesheets was consuming hours of administrative overhead every month.',
    solution: 'Engineered an end-to-end workflow in Make.com/n8n connecting task tracking databases directly to OpenAI APIs for automatic summary generation and PDF invoice creation.',
    tags: ['Make.com', 'n8n', 'OpenAI API', 'Airtable', 'Webhooks'],
    githubUrl: '#',
    liveUrl: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950 text-slate-100 px-6 relative border-t border-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Projects & Systems</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A selection of web applications and automated AI engines built to solve real-world operational challenges.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              <div>
                {/* Category Badge */}
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
                  {project.category}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-100 mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Problem / Solution Highlights */}
                <div className="space-y-3 my-4 p-3.5 bg-slate-950/80 rounded-lg border border-slate-800/80 text-xs">
                  <div>
                    <span className="font-semibold text-rose-400">Challenge: </span>
                    <span className="text-slate-300">{project.problem}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-emerald-400">Solution: </span>
                    <span className="text-slate-300">{project.solution}</span>
                  </div>
                </div>
              </div>

              {/* Tags & Action Links */}
              <div>
                <div className="flex flex-wrap gap-2 my-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-slate-800 text-slate-300 border border-slate-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-3 border-t border-slate-800 text-sm font-medium">
                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                    >
                      Live Demo &rarr;
                    </Link>
                  )}
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      className="text-slate-400 hover:text-slate-200 transition-colors"
                    >
                      Code / Spec
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}