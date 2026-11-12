import Image from 'next/image';
import Link from 'next/link';

const highlights = [
  'Full-Stack Engineering',
  'n8n & AI Orchestration',
  'Systems Architecture',
];

export default function About() {
  return (
    <section
      id="about"
      className="grid w-full max-w-6xl scroll-mt-28 grid-cols-1 items-center gap-14 py-8 lg:grid-cols-12 lg:gap-16"
    >
      <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0">
        <div
          aria-hidden="true"
          className="absolute -inset-8 rounded-full bg-gradient-to-br from-purple-600/30 via-fuchsia-500/20 to-indigo-500/25 blur-3xl"
        />
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-purple-500/30 bg-[#140C29] shadow-[0_24px_80px_rgba(88,28,135,0.2)]">
          <Image
            src="/founder.jpg"
            alt="Akinwande Ayomide Daniel, founder of New Raven Technologies"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0b0415]/65 via-transparent to-purple-950/10"
          />
        </div>

        <div className="absolute -bottom-5 right-3 flex max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-2xl border border-purple-400/20 bg-[#140C29]/85 px-4 py-3 shadow-xl shadow-purple-950/40 backdrop-blur-xl sm:right-6">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-xs font-medium text-slate-100 sm:text-sm">
            Founder &amp; Lead Systems Architect
          </span>
        </div>
      </div>

      <div className="space-y-7 lg:col-span-7">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-300 sm:text-xs">
            <span className="h-px w-7 bg-gradient-to-r from-purple-400 to-fuchsia-400" />
            The Architect Behind the Studio
          </span>

          <div className="space-y-3">
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
              Akinwande Daniel{' '}
            </h2>
            <p className="text-lg font-medium text-slate-300 sm:text-xl">
              Full-Stack Software Engineer{' '}
              <span className="text-purple-400">&amp;</span> AI Automation
                Specialist
            </p>
          </div>
        </div>

        <div className="max-w-2xl space-y-4 text-sm leading-7 text-slate-400 sm:text-base">
          <p>
            Hey, I’m Akinwande Ayomide Daniel, a Computer Science student, full-stack builder, and automation tinkerer. What started as late-night curiosity wiring together APIs and self-hosted workflows turned into New Raven, my personal playground for building sleek web apps and smart automations that actually solve everyday headaches. When I’m not deep in code, mapping out system logic, or obsessing over clean UI, you’ll probably find me exploring the latest in AI and automation tech. I’m all about turning ideas into reality, one line of code at a time.
          </p>
          <p>
            I build systems from the inside out: fast, thoughtful React and
            Next.js experiences connected to dependable back-end architecture.
            Every interface is designed to feel effortless because the
            engineering underneath is deliberate.
            
            Then I connect the moving parts with low-overhead, self-hosted n8n
            workflows, custom APIs, and intelligent AI agents, turning repetitive
            operations into reliable systems and eliminating bottlenecks before
            they slow a business down.
          </p>
        </div>

        <ul className="flex flex-wrap gap-2.5" aria-label="Areas of expertise">
          {highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full border border-purple-500/20 bg-[#140C29]/80 px-3.5 py-2 text-xs font-medium text-purple-200 transition-colors duration-200 hover:border-purple-400/40 hover:bg-purple-950/60"
            >
              {highlight}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-5 pt-1">
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/35 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-700/30"
          >
            Work With Me
            <i
              aria-hidden="true"
              className="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="#solutions"
            className="text-sm font-medium text-slate-400 transition-colors hover:text-purple-300"
          >
            Explore solutions
          </Link>
        </div>
      </div>
    </section>
  );
}