import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { openSmartEmail } from '../utils/openSmartEmail';
import { PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Skills', href: '#skills' },
    { label: 'Awards', href: '#awards' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0f19]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold tracking-tight text-white">
          Arjun<span className="text-yellow-400"> N</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-300 transition hover:text-yellow-400"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => openSmartEmail(PROFILE.email)}
            className="rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-yellow-300"
          >
            Contact Me
          </button>
        </nav>

        <button
          className="text-slate-200 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0b0f19] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-yellow-400"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openSmartEmail(PROFILE.email);
              }}
              className="mt-2 rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-950"
            >
              Contact Me
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
