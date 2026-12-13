'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-5 inset-x-0 z-50 flex justify-center px-4">
      <nav className="flex items-center justify-between gap-6 px-6 py-3 rounded-full bg-[#140C29]/80 backdrop-blur-xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] max-w-4xl w-full transition-all duration-300">
        
        {/* Brand Logo */}

        <Link href="#home" className="flex items-center gap-2 font-bold text-lg text-white hover:opacity-90 transition">
          <Image src="/NRlogo.jpg" alt="" width={30} height={30} className="rounded-full object-cover" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-300 tracking-wide font-extrabold">
            NewRaven
          </span>
          <span className="text-purple-300 text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950/80 border border-purple-500/30 uppercase tracking-widest">
            TECH
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <li><Link href="#home" className="hover:text-purple-400 transition-colors">Home</Link></li>
          <li><Link href="#solutions" className="hover:text-purple-400 transition-colors">Solutions</Link></li>
          <li><Link href="#stack" className="hover:text-purple-400 transition-colors">Tech Stack</Link></li>
          <li><Link href="#contact" className="hover:text-purple-400 transition-colors">Contact</Link></li>
        </ul>

        {/* Right Status Badge & Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-200 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Studio Live</span>
          </div>

          {/* Mobile Menu Icon Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center text-slate-300 hover:text-white focus:outline-none rounded-xl bg-purple-950/40 border border-purple-500/20 transition-all hover:bg-purple-900/40"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <i className="fa-solid fa-xmark text-base text-purple-300" />
            ) : (
              <i className="fa-solid fa-bars-staggered text-sm text-purple-300" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="absolute top-20 inset-x-4 bg-[#120826]/95 backdrop-blur-2xl border border-purple-500/30 rounded-3xl p-6 shadow-2xl md:hidden">
          <ul className="flex flex-col gap-4 text-center text-base font-medium text-slate-200">
            <li>
              <Link href="#home" onClick={() => setIsOpen(false)} className="block py-2 hover:text-purple-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="#solutions" onClick={() => setIsOpen(false)} className="block py-2 hover:text-purple-400 transition">
                Solutions
              </Link>
            </li>
            <li>
              <Link href="#stack" onClick={() => setIsOpen(false)} className="block py-2 hover:text-purple-400 transition">
                Tech Stack
              </Link>
            </li>
            <li>
              <Link href="#contact" onClick={() => setIsOpen(false)} className="block py-2 hover:text-purple-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}