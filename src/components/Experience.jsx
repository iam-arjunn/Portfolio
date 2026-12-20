import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Building2 } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../data/portfolioData';

function CompanyLogo({ src, name }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-yellow-400"
        title={`Add ${name} logo in public/assets/`}
      >
        <Building2 size={22} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-1.5"
    />
  );
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-white md:text-3xl">
        <Briefcase className="text-yellow-400" /> Experience
      </h2>

      <div className="space-y-6">
        {EXPERIENCE.map((exp, idx) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-4">
                <CompanyLogo src={exp.logo} name={exp.company} />
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                  <p className="text-sm text-slate-400">{exp.location}</p>
                </div>
              </div>
              <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-300">
                {exp.duration}
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {exp.roles.map((role) => (
                <div key={role.title} className="relative border-l-2 border-yellow-400/50 pl-5">
                  <h4 className="text-base font-semibold text-white">{role.title}</h4>
                  <p className="text-xs text-slate-400">
                    {role.type} · {role.period}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <h2 className="mb-6 mt-14 flex items-center gap-3 text-2xl font-bold text-white md:text-3xl">
        <GraduationCap className="text-yellow-400" /> Education
      </h2>
      {EDUCATION.map((edu) => (
        <div key={edu.institution} className="glass-card flex items-center gap-5 rounded-2xl p-6">
          <img
            src={edu.logo}
            alt={edu.institution}
            className="h-16 w-16 shrink-0 rounded-xl bg-white object-contain p-1.5"
          />
          <div>
            <h3 className="text-lg font-bold text-white">{edu.institution}</h3>
            <p className="text-sm text-slate-200">{edu.degree}</p>
            <p className="text-xs text-slate-400">{edu.period}</p>
            {edu.grade && <p className="mt-0.5 text-xs font-medium text-yellow-400">Grade: {edu.grade}</p>}
          </div>
        </div>
      ))}
    </section>
  );
}
