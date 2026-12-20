import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Code2 } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

export default function Skills() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -280 : 280;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-white md:text-3xl">
        <Code2 className="text-yellow-400" /> Skills
      </h2>

      <div className="relative flex items-center">
        <button
          onClick={() => scroll('left')}
          aria-label="Scroll skills left"
          className="absolute -left-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111827]/90 text-white shadow-lg backdrop-blur transition hover:border-yellow-400 hover:text-yellow-400 md:-left-5"
        >
          <ChevronLeft size={20} />
        </button>

        <div
          ref={scrollRef}
          className="no-scrollbar flex w-full gap-6 overflow-x-auto scroll-smooth px-4 py-3"
        >
          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="group relative flex h-60 w-52 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#1f2229] p-4 shadow-md transition duration-300 hover:border-yellow-400/50"
            >
              <div className="flex flex-col items-center transition duration-300 group-hover:scale-95 group-hover:opacity-0">
                <div className="flex h-36 w-36 items-center justify-center rounded-lg bg-white p-3">
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-white">{skill.name}</p>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 p-5 text-center opacity-0 transition duration-300 group-hover:opacity-100">
                <p className="text-xs leading-relaxed text-slate-200">{skill.certification}</p>
                <a
                  href={skill.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 rounded-md bg-yellow-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-yellow-300"
                >
                  Show Credential
                </a>
                <p className="mt-3 text-sm font-bold text-white">{skill.name}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          aria-label="Scroll skills right"
          className="absolute -right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111827]/90 text-white shadow-lg backdrop-blur transition hover:border-yellow-400 hover:text-yellow-400 md:-right-5"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
