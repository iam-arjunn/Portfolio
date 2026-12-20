import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { openSmartEmail } from '../utils/openSmartEmail';

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <div className="glass-card rounded-3xl p-8 text-center md:p-14">
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">Get in Touch</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">
          Open to discussing SAP BTP, cloud-native architecture, and enterprise agentic AI.
          Clicking email automatically opens your native mail app on mobile or Gmail Compose on desktop.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() =>
              openSmartEmail(
                PROFILE.email,
                'Connecting via Portfolio',
                'Hi Arjun,\n\nI came across your portfolio and would love to connect.'
              )
            }
            className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-yellow-400/25 transition hover:bg-yellow-300"
          >
            <Mail size={18} /> Email Me <ExternalLink size={14} />
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition hover:border-yellow-400/50 hover:bg-white/10"
          >
            <Linkedin size={18} /> LinkedIn
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition hover:border-yellow-400/50 hover:bg-white/10"
          >
            <Github size={18} /> GitHub
          </a>
        </div>
      </div>

      <footer className="mt-12 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name} · Built with React, Vite, Tailwind CSS &amp; Framer Motion
      </footer>
    </section>
  );
}
