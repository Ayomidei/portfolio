import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-purple-500/20 bg-[#0E0720]/80 backdrop-blur-lg py-8 text-xs text-slate-400 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-row items-start justify-start gap-2 mb-4">
        <Link href="https://github.com/ayomidei" target="_blank" rel="noopener noreferrer">
          GitHub
        </Link>
        <span className="mx-2">|</span>
        <Link href="https://www.linkedin.com/company/newraven-tech/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </Link>
        <span className="mx-2">|</span>
        <Link href="https://www.instagram.com/newraventech_/" target="_blank" rel="noopener noreferrer">
          Instagram
        </Link>
      </div>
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