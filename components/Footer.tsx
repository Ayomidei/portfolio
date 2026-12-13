import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-purple-500/20 bg-[#0E0720]/80 backdrop-blur-lg py-8 text-xs text-slate-400 mt-20">
      <nav
        aria-label="Social media"
        className="max-w-6xl mx-auto px-6 flex items-center justify-center md:justify-start gap-3 mb-4"
      >
        <Link
          href="https://github.com/ayomidei"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-500/20 bg-purple-950/30 text-slate-400 transition hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <i className="fa-brands fa-github text-base" aria-hidden="true" />
        </Link>
        <Link
          href="https://www.linkedin.com/in/ayomide-akinwande-187b6925a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-500/20 bg-purple-950/30 text-slate-400 transition hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <i className="fa-brands fa-linkedin-in text-base" aria-hidden="true" />
        </Link>
        <Link
          href="https://www.instagram.com/newraventech_/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-500/20 bg-purple-950/30 text-slate-400 transition hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <i className="fa-brands fa-instagram text-base" aria-hidden="true" />
        </Link>
        <Link
          href="https://wa.me/09153899050"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-500/20 bg-purple-950/30 text-slate-400 transition hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
        </Link>
      </nav>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Tag */}
        {/* <div className="flex items-center gap-2 font-bold text-white text-base">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-300">
            NewRaven
          </span>
          <span className="text-purple-300 text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950/80 border border-purple-500/30 uppercase tracking-widest">
            TECH
          </span>
        </div>

        {/* Copyright */}
        <p className="font-mono text-[11px] text-slate-400">
          &copy; 2026 New Raven Technologies. All rights reserved.
        </p>

        {/* Back to Top Link */}
        <div className="flex items-center gap-4 text-slate-400">
          <Link
            href="#home"
            className="hover:text-purple-400 transition flex items-center gap-1.5 font-mono text-xs group"
          >
            <span>Back to Top</span>
            <i className="fa-solid fa-arrow-up text-[10px] group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

      </div>
    </footer>
  );
}