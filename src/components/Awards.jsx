import { useState } from 'react';
import { Trophy } from 'lucide-react';
import { AWARDS } from '../data/portfolioData';

function AwardPhoto({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-48 w-full items-center justify-center rounded-xl border border-dashed border-white/15 bg-slate-900/60 text-xs text-slate-500">
        Add award photo
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-yellow-400/20 bg-slate-900/50 p-2">
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="mx-auto max-h-60 w-auto rounded-lg object-contain"
      />
    </div>
  );
}

export default function Awards() {
  return (
    <section id="awards" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-white md:text-3xl">
        <Trophy className="text-yellow-400" /> Awards &amp; Recognition
      </h2>

      <div className="space-y-8">
        {AWARDS.map((award) => {
          const images = award.images || [];
          const gridClass =
            images.length === 1
              ? 'mx-auto max-w-md grid-cols-1'
              : 'grid-cols-1 sm:grid-cols-2';

          return (
            <div key={award.title} className="glass-card rounded-2xl p-6 md:p-8">
              <h3 className="text-xl font-bold text-white">{award.title}</h3>
              {award.issuer && <p className="mt-1 text-sm text-yellow-400">{award.issuer}</p>}
              {award.description && (
                <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-300">
                  {award.description}
                </p>
              )}

              {images.length > 0 && (
                <div className={`mt-6 grid gap-5 ${gridClass}`}>
                  {images.slice(0, 4).map((imgSrc, i) => (
                    <AwardPhoto key={`${award.title}-${i}`} src={imgSrc} alt={`${award.title} ${i + 1}`} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
