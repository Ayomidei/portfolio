import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Techstack from '@/components/Techstack';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Projects from '@/components/Projects';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#0b0415] text-slate-100 selection:bg-purple-500 selection:text-white overflow-x-hidden">
      {/* Ambient Glow Backgrounds */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-purple-700/20 rounded-full blur-[140px]" />
        <div className="absolute top-[40%] -left-32 w-[450px] h-[450px] bg-fuchsia-800/15 rounded-full blur-[150px]" />
      </div>
      <Navbar />

      {/* Main Content Container with full width and centered constraints */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-20 space-y-32 pt-10">
        <Hero />
        <About />
        <Projects />
        <Techstack />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

// import Hero from '@/components/Hero';
// import Projects from '@/components/Projects';
// import Skills from '@/components/Skills';
// import Solutions from '@/components/Solutions';
// export default function Home() {
//   return (
//     <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white">
//       <Hero />
//       <Solutions />
//       <Projects />
//       <Skills />
//       <Contact />
//     </main>
//   );
// }