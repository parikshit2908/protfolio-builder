"use client";

import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="mx-auto w-[min(1100px,92%)] py-20">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="md:col-span-2">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="mt-3 max-w-prose text-base-fg/80">
            Holographic profile with dynamic stats: auto-sync GitHub, writing, and speaking snapshots. Built to adapt your tone and amplify your impact stories.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-white/5 p-4">
              <div className="text-2xl font-semibold">12+</div>
              <div className="opacity-70">Years</div>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <div className="text-2xl font-semibold">40+</div>
              <div className="opacity-70">Projects</div>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <div className="text-2xl font-semibold">5x</div>
              <div className="opacity-70">Avg KPI lift</div>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <div className="text-2xl font-semibold">∞</div>
              <div className="opacity-70">Curiosity</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}




