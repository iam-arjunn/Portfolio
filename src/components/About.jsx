import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-2xl p-8 md:p-10"
      >
        <h2 className="text-2xl font-bold text-white md:text-3xl">About Me</h2>
        <p className="mt-4 leading-relaxed text-slate-300">{PROFILE.about}</p>
      </motion.div>
    </section>
  );
}
