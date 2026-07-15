"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    image: "/Ecommerce.png",
    description: "A high-performance e-commerce solution with dynamic routing and seamless checkout.",
    bullets: [
      "Built with Next.js App Router for optimal SEO and performance.",
      "Integrated Stripe for seamless payment processing.",
      "Implemented a custom cart and checkout flow.",
      "Utilized Redux Toolkit for complex state management.",
      "Ensured WCAG AA accessibility standards across all components."
    ],
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    image: "/saasdashboard.png",
    description: "Analytics dashboard for SaaS businesses with real-time data sync.",
    bullets: [
      "Real-time data visualization using Recharts and WebSockets.",
      "Dark mode support with Tailwind CSS.",
      "Authentication and authorization via NextAuth.",
      "Optimized database queries with Prisma ORM.",
      "Implemented role-based access control (RBAC) for team management."
    ],
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: 3,
    title: "AI Writing Assistant",
    image: "/Aiwritingassitant.jpg",
    description: "An AI-powered tool for content creators that accelerates the writing process.",
    bullets: [
      "Integrated OpenAI's GPT-4 API for text generation.",
      "Built a rich text editor from scratch using ProseMirror.",
      "Implemented a document management system.",
      "Deployed on Vercel with edge functions for low latency.",
      "Created an intuitive sidebar for version history and undo/redo states."
    ],
    gradient: "from-pink-500/20 to-orange-500/20"
  }
];

export default function WorkShowcase() {
  const [activeProject, setActiveProject] = useState(0);
  const leftSideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!leftSideRef.current) return;

      const cards = leftSideRef.current.querySelectorAll('.project-card');
      let minDistance = Infinity;
      let activeIndex = 0;

      const viewportCenter = window.innerHeight / 2;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(viewportCenter - cardCenter);

        if (distance < minDistance) {
          minDistance = distance;
          activeIndex = index;
        }
      });

      if (activeIndex !== activeProject) {
        setActiveProject(activeIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeProject]);

  return (
    <section className="w-full max-w-7xl mx-auto px-6 pb-24 mt-32 flex flex-col md:flex-row gap-16 relative items-start">

      {/* Left Side: Scrolling Cards */}
      <div ref={leftSideRef} className="w-full md:w-7/12 flex flex-col gap-[15vh] pb-[20vh] pt-[10vh]">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className={`project-card w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-white/5 relative transition-all duration-700 ease-out ${activeProject === idx
              ? 'opacity-100 scale-100 shadow-[0_0_40px_rgba(255,255,255,0.05)]'
              : 'opacity-30 scale-95'
              }`}
          >
            {project.image ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <>
                {/* Placeholder for project images - gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-opacity duration-700`}></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 mb-6 rounded-full bg-white/10 flex items-center justify-center border border-white/10 backdrop-blur-md">
                    <svg className="w-10 h-10 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-medium text-white/90 tracking-wide">{project.title}</h3>
                  <p className="text-gray-400 mt-4 text-sm max-w-sm">Replace this with an actual image in the future</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Right Side: Sticky Content */}
      <div className="w-full md:w-5/12 md:sticky md:top-[25vh] pt-10">
        <div className="relative w-full pl-0 md:pl-4">

          <div className="relative z-10 transition-all duration-500" key={activeProject}>
            <h2
              className="text-4xl font-playfair font-medium text-white mb-4 animate-slideInGlow"
              style={{ animationDuration: '0.6s' }}
            >
              {projects[activeProject].title}
            </h2>
            <p
              className="text-gray-300 font-light mb-10 text-lg animate-slideInGlow opacity-0"
              style={{ animationDuration: '0.6s', animationDelay: '0.1s', animationFillMode: 'forwards' }}
            >
              {projects[activeProject].description}
            </p>

            <ul className="space-y-6">
              {projects[activeProject].bullets.map((bullet, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 text-gray-400 font-light text-base animate-slideInGlow opacity-0"
                  style={{
                    animationDuration: '0.6s',
                    animationDelay: `${0.2 + i * 0.1}s`,
                    animationFillMode: 'forwards'
                  }}
                >
                  <span className="text-blue-500 mt-1 text-sm">✦</span>
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </section>
  );
}
