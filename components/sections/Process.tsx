"use client";

import { motion } from 'framer-motion';

const steps = [
  { name: 'Discover', detail: 'Interview, audit, goals' },
  { name: 'Design', detail: 'Flows, visuals, motion' },
  { name: 'Develop', detail: 'Implement, iterate' },
  { name: 'Deliver', detail: 'Measure, optimize' },
];

export function Process() {
  return (
    <section id="process" className="mx-auto w-[min(1100px,92%)] py-20">
      <h2 className="text-2xl font-semibold">Process</h2>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-4">
            <div className="text-sm opacity-80">Step {i + 1}</div>
            <div className="mt-1 text-lg font-medium">{s.name}</div>
            <div className="mt-2 text-sm opacity-70">{s.detail}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}




