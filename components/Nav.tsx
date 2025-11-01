"use client";

import { useTheme } from './ThemeProvider';
import { motion } from 'framer-motion';

export function Nav() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="sticky top-0 z-40">
      <div className="mx-auto mt-4 w-[min(1100px,92%)]">
        <div className="glass flex items-center justify-between rounded-2xl px-4 py-3 shadow-neo">
          <div className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.05 }} className="h-8 w-8 rounded-full bg-brand/30 ring-1 ring-brand/40" />
            <span className="text-sm opacity-80">Futuristic Portfolio</span>
          </div>
          <div className="flex items-center gap-1">
            {['About','Projects','Process','Contact'].map((label) => (
              <a key={label} className="rounded-full px-3 py-2 text-sm opacity-80 hover:bg-white/5" href={`#${label.toLowerCase()}`}>
                {label}
              </a>
            ))}
            <button onClick={toggleTheme} className="ml-2 rounded-full bg-brand/20 px-3 py-2 text-sm focus-ring">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}




