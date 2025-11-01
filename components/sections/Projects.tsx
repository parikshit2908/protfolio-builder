"use client";

import { motion } from 'framer-motion';

const demoProjects = [
  { id: 1, title: 'Neon Commerce', kpi: 'Checkout +32%', stack: ['Next.js','R3F','Stripe'] },
  { id: 2, title: 'BioViz Lab', kpi: 'Time-to-Insight -44%', stack: ['D3','WebGL'] },
  { id: 3, title: 'Cosmic Docs', kpi: 'Activation +21%', stack: ['MDX','Search'] },
];

export function Projects() {
  return (
    <section id="projects" className="mx-auto w-[min(1100px,92%)] py-20">
      <h2 className="text-2xl font-semibold">Featured Projects</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {demoProjects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-base/40 shadow-neo"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-brand/15 to-transparent" />
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">{p.title}</h3>
                <div className="rounded-full bg-brand/20 px-3 py-1 text-xs ring-1 ring-brand/40">{p.kpi}</div>
              </div>
              <div className="mt-2 text-sm opacity-70">{p.stack.join(' • ')}</div>
              <button className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-sm hover:bg-white/10 focus-ring">Read case study</button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}




