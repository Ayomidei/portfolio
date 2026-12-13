interface TechCategory {
  title: string;
  description: string;
  icon: string;
  skills: { name: string; level: number; highlight?: string }[];
}

const techCategories: TechCategory[] = [
  {
    title: 'Frontend & UI Engineering',
    description: 'Building lightning-fast, fully responsive, and visually striking client interfaces.',
    icon: 'fa-solid fa-code',
    skills: [
      { name: 'React.js & Next.js (App Router)', level: 92, highlight: 'Core Stack' },
      { name: 'Tailwind CSS & Modern UI', level: 95, highlight: 'Pixel-Perfect' },
      { name: 'TypeScript & JavaScript (ES6+)', level: 88 },
      {name: 'Python', level: 65},
      { name: 'HTML5 / CSS3 & Responsive Design', level: 95 },
    ],
  },
  {
    title: 'AI Agents & Automation',
    description: 'Orchestrating autonomous workflows, webhooks, and multi-step AI pipelines.',
    icon: 'fa-solid fa-wand-magic-sparkles',
    skills: [
      { name: 'n8n (Self-Hosted & Cloud Workflows)', level: 96, highlight: 'Flagship' },
      { name: 'OpenAI & Claude API Integration', level: 90, highlight: 'AI Logic' },
      { name: 'Make.com & Zapier Automation', level: 85 },
      { name: 'REST APIs & Webhook Architecture', level: 92 },
    ],
  },
  {
    title: 'Backend & Data Infrastructure',
    description: 'Managing relational databases, server environments, and deployment ops.',
    icon: 'fa-solid fa-server',
    skills: [
      { name: 'Airtable & Relational Schemas', level: 94, highlight: 'Data Hub' },
      { name: 'Node.js & Express.js', level: 82 },
      { name: 'Docker, WSL & Linux Environments', level: 85, highlight: 'Self-Hosted' },
      { name: 'Git, GitHub & CI/CD Pipelines', level: 90 },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="w-full scroll-mt-28 space-y-12">
      
      {/* Section Header */}
      <div className="w-full space-y-4 border-b border-purple-500/10 pb-8">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/50 px-3.5 py-1 rounded-full border border-purple-500/30">
          Capabilities &amp; Core Tools
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            The New Raven <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-300 to-indigo-300">
              Technology Stack
            </span>
          </h2>
          <p className="text-slate-400 text-sm max-w-md leading-relaxed">
            The battle-tested framework of modern frontend tools, AI integrations, and backend automation engines powering our systems.
          </p>
        </div>
      </div>

      {/* 3 Pillar Cards Grid */}
      <div
        role="region"
        aria-label="Technology stack cards"
        tabIndex={0}
        className="flex w-full snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
      >
        {techCategories.map((cat, idx) => (
          <div
            key={idx}
            className="w-[85%] max-w-sm shrink-0 snap-start rounded-3xl bg-[#140C29]/80 backdrop-blur-md border border-purple-500/20 p-7 flex flex-col justify-between group hover:border-purple-400/50 hover:shadow-[0_15px_30px_rgba(168,85,247,0.15)] transition-all duration-300 hover:-translate-y-1 lg:w-auto lg:max-w-none"
          >
            <div className="space-y-6">
              
              {/* Category Header */}
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-purple-900/40 border border-purple-500/30 text-purple-300 flex items-center justify-center text-lg shadow-inner">
                  <i className={cat.icon} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition">
                    {cat.title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {cat.description}
              </p>

              {/* Skill Bars / Items */}
              <div className="space-y-4 pt-2">
                {cat.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-medium flex items-center gap-2">
                        {skill.name}
                        {skill.highlight && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-purple-950 text-purple-300 border border-purple-500/30 uppercase">
                            {skill.highlight}
                          </span>
                        )}
                      </span>
                      <span className="text-purple-400 font-mono font-bold">{skill.level}%</span>
                    </div>
                    
                    {/* Progress Bar Track */}
                    <div className="w-full h-1.5 bg-purple-950/60 rounded-full overflow-hidden border border-purple-500/20">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-400 rounded-full transition-all duration-1000 group-hover:shadow-[0_0_10px_rgba(216,180,254,0.6)]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Bottom Card Footer Accent */}
            <div className="pt-6 mt-6 border-t border-purple-500/15 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Production Ready</span>
              <span className="text-emerald-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Verified
              </span>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}