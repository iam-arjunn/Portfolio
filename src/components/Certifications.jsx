import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

function CertImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-60 w-full items-center justify-center border-b border-white/10 bg-slate-900/60 text-slate-500">
        <div className="flex flex-col items-center gap-2">
          <Award size={32} className="text-yellow-400/70" />
          <span className="text-xs">Add full certificate image</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden border-b border-white/10 bg-white">
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="block h-auto w-full object-contain"
      />
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-white md:text-3xl">
        <Award className="text-yellow-400" /> Certifications
      </h2>
      <div className="grid gap-8 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="glass-card flex flex-col overflow-hidden rounded-2xl"
          >
            <CertImage src={cert.image} alt={cert.title} />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                  {cert.issuer} · {cert.date}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-white">{cert.title}</h3>
              </div>
              {cert.credentialUrl && cert.credentialUrl !== '#' && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg bg-yellow-400/15 px-3.5 py-2 text-xs font-semibold text-yellow-300 transition hover:bg-yellow-400/25"
                >
                  Show Credential <ExternalLink size={13} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
