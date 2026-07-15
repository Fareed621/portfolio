import Image from "next/image";
import { ArrowRight, Copy } from "lucide-react";
import WorkShowcase from "./components/WorkShowcase/WorkShowcase";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center">
      {/* Hero Section */}
      <div className="relative w-full min-h-[calc(100vh-100px)] flex flex-col items-center justify-center overflow-hidden">

        {/* Background Glow/Curve Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-[400px] w-full z-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[150%] h-[400px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-400/20 via-blue-900/5 to-transparent rounded-[100%] blur-3xl opacity-60"></div>
          <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[120%] h-[300px] border-t border-white/20 rounded-[100%] bg-gradient-to-t from-black via-black to-transparent"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center w-full mt-[-120px]">

          {/* Announcement Pill */}
          <div className="flex items-center gap-3 px-1.5 py-1.5 bg-white/5 border border-white/10 rounded-full mb-12 hover:bg-white/10 transition-colors cursor-pointer text-sm">
            <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded-full font-medium text-xs">New</span>
            <span className="text-gray-300 font-medium mr-2 flex items-center gap-2">
              Keythm — feel every keystroke <span className="text-gray-500 text-xs -mt-0.5">&gt;</span>
            </span>
          </div>

          {/* Hero Typography */}
          <h1 className="text-[3.5rem] leading-[1.1] font-medium text-center tracking-tight text-[#f3f4f6] mt-[-10px]">
            Code that feels designed.
          </h1>
          <h1 className="text-[3.5rem] leading-[1.1] text-center tracking-tight font-playfair italic text-[#d1d5db] font-light mt-[-20px]">
            Engineering that actually ships.
          </h1>

          {/* Profile Subtext */}
          <div className="flex items-center gap-3 mt-14 text-2xl text-gray-300 font-light">
            <span>Hello, I&apos;m Ghulam Fareed</span>
            <div className="group relative w-16 h-8 mx-1 flex-shrink-0 cursor-pointer">
              {/* Hi emoji */}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 text-xl pointer-events-none">
                👋
              </span>

              <div className="relative w-full h-full rounded-full overflow-hidden border border-white/20 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                <Image
                  src="/fareed.png"
                  alt="fareed"
                  fill
                  className="object-cover cursor-pointer"
                />
              </div>
            </div>
            <span>a Full Stack Developer</span>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="absolute bottom-16 z-20">
          <div className="flex items-center gap-1 p-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10 shadow-2xl">
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-medium text-sm hover:bg-gray-200 transition-colors">
              Let&apos;s Connect <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-gray-300 font-medium text-sm hover:text-white transition-colors">
              <Copy className="w-4 h-4 text-gray-500" />
              ghulamfareed121314@gmail.com
            </button>
          </div>
        </div>

      </div>

      {/* Bento Grid Cards Section */}
      <section className="w-full px-6 py-24 flex flex-col gap-6 relative z-10">

        {/* 2 cards row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[350px] hover:bg-white/10 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.1)] hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div className="mt-12">
                <h3 className="text-2xl font-medium text-white mb-3">Frontend Engineering</h3>
                <p className="text-gray-400 font-light leading-relaxed">
                  Crafting pixel-perfect, fluid interfaces using React, Next.js, and modern CSS techniques. Every animation and interaction is thoughtfully designed.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[350px] hover:bg-white/10 transition-all duration-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.1)] hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
              <div className="mt-12">
                <h3 className="text-2xl font-medium text-white mb-3">Backend Architecture</h3>
                <p className="text-gray-400 font-light leading-relaxed">
                  Building scalable and robust APIs, managing databases, and ensuring the systems run seamlessly with Node.js and cloud services.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 3 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[300px] hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl -ml-10 -mb-10 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="text-xl font-medium text-white mb-2">Performance</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Optimizing bundle sizes, minimizing layout shifts, and delivering lightning-fast experiences for users.
                </p>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[300px] hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl -ml-10 -mb-10 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-5 h-5 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="text-xl font-medium text-white mb-2">UI/UX Design</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Translating complex requirements into intuitive, engaging, and beautiful user interfaces.
                </p>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[300px] hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl -ml-10 -mb-10 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="text-xl font-medium text-white mb-2">Systems Architecture</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Designing highly available systems and establishing robust deployment pipelines.
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>
      <div>
        <h3 className="text-xl font-playfair bold font-light text-white">Case studies</h3>
      </div>
      <h1 className="text-6xl font-playfair font-light">
        <span className="text-white">
          Curated{" "}
        </span>

        <span
          className="
    italic
    inline-block
    bg-gradient-to-r
    from-blue-600
    via-purple-600
    to-pink-500
    bg-clip-text
    text-transparent
    drop-shadow-[0_0_18px_rgba(168,85,247,0.7)]
    animate-slideInGlow
  "
        >
          work
        </span>
      </h1>

      {/* Showcase component rendering left scrolling cards and right sticky info */}
      <WorkShowcase />
      <div>
        <h3 className="text-xl font-playfair bold font-light text-white">FROM THE DESK</h3>
      </div>
      <h1 className="text-6xl font-playfair font-light">
        <span className="text-white">
          Thoughts &{" "}
        </span>

        <span
          className="
    italic
    inline-block
    bg-gradient-to-r
    from-blue-600
    via-purple-600
    to-pink-500
    bg-clip-text
    text-transparent
    drop-shadow-[0_0_18px_rgba(168,85,247,0.7)]
    animate-slideInGlow
  "
        >
          Writing
        </span>
      </h1>
      <section className="w-full px-6 py-24 flex flex-col gap-6 relative z-10">

        {/* 3 cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 3 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[300px] hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl -ml-10 -mb-10 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="text-xl font-medium text-white mb-2">Peakness</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Personal experiences, challenges, and ideas from my journey as a computer science student, full-stack developer, and lifelong learner.</p>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[300px] hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl -ml-10 -mb-10 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-5 h-5 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="text-xl font-medium text-white mb-2">Thoughts between the code</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Writing about creativity, ambition, productivity, and the moments that inspire me outside the world of programming.
                </p>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl p-8 min-h-[300px] hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl -ml-10 -mb-10 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="text-xl font-medium text-white mb-2">Beyond the Screen</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Writing about creativity, ambition, productivity, and the moments that inspire me outside the world of programming.
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
}