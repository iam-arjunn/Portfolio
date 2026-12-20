import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { openSmartEmail } from '../utils/openSmartEmail';

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-400/15 blur-3xl" />
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-center md:text-left"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-300">
            <MapPin size={14} /> {PROFILE.location}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>
          <p className="mt-4 text-lg font-medium text-slate-300">{PROFILE.headline}</p>
          <p className="mt-2 text-sm text-yellow-400">{PROFILE.subHeadline}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <button
              onClick={() => openSmartEmail(PROFILE.email)}
              className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-yellow-400/20 transition hover:bg-yellow-300"
            >
              <Mail size={18} /> Contact Me
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-yellow-400/50 hover:bg-white/10"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-yellow-400/50 hover:bg-white/10"
            >
              <Github size={18} /> GitHub
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="h-56 w-56 overflow-hidden rounded-full border-4 border-yellow-400/40 shadow-2xl shadow-yellow-400/20 md:h-72 md:w-72">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
