"use client";

import { motion } from 'framer-motion';

const quotes = [
  { name: 'A. Rivera', role: 'CTO, NeonCo', quote: 'Raised our conversion by 30% with a breathtaking experience.' },
  { name: 'M. Jain', role: 'Design Lead, BioLab', quote: 'A perfect mix of motion, clarity, and speed.' },
  { name: 'S. Park', role: 'PM, CosmicDocs', quote: 'Delivered complex flows with elegant simplicity.' },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto w-[min(1100px,92%)] py-20">
      <h2 className="text-2xl font-semibold">Testimonials</h2>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {quotes.map((q, i) => (
          <motion.blockquote key={q.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-4">
            <p className="text-base">“{q.quote}”</p>
            <footer className="mt-3 text-sm opacity-70">— {q.name}, {q.role}</footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}




