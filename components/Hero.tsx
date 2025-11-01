"use client";

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Suspense } from 'react';

function KineticOrb() {
  return (
    <mesh>
      <icosahedronGeometry args={[1.1, 1]} />
      <meshStandardMaterial color="#00FFFF" metalness={0.6} roughness={0.2} emissive="#00FFFF" emissiveIntensity={0.35} />
    </mesh>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative mx-auto mt-6 w-[min(1100px,92%)]">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <motion.h1
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-semibold tracking-tight md:text-5xl"
          >
            Build a portfolio from the future
          </motion.h1>
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-prose text-base text-base-fg/80"
          >
            Motion-first design, 3D interactions, glassmorphism, neon accents, AI helpers, and accessible performance.
          </motion.p>
          <div className="flex gap-3 pt-2">
            <a href="#projects" className="rounded-xl bg-brand/20 px-4 py-2 ring-1 ring-brand/40 hover:bg-brand/30 focus-ring">
              Explore Projects
            </a>
            <a href="#contact" className="rounded-xl bg-white/5 px-4 py-2 ring-1 ring-white/10 hover:bg-white/10 focus-ring">
              Book a Call
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-base/40 shadow-neo">
          <Suspense fallback={null}>
            <Canvas camera={{ position: [0, 0, 3] }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[4, 4, 4]} intensity={2} />
              <KineticOrb />
              <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.8} />
            </Canvas>
          </Suspense>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}




