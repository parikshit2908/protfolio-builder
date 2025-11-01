"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Command = {
  id: string;
  title: string;
  action: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const commands: Command[] = useMemo(() => [
    { id: 'go-hero', title: 'Go to Hero', action: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
    { id: 'go-projects', title: 'Go to Projects', action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
    { id: 'go-about', title: 'Go to About', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
    { id: 'go-contact', title: 'Go to Contact', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
  ], []);

  const filtered = commands.filter(c => c.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="glass w-full max-w-xl rounded-xl p-2 shadow-neo" onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 rounded-md border border-white/10 bg-base/40 p-2">
                <kbd className="rounded bg-base-muted px-2 py-1 text-xs text-base-fg/70">⌘K</kbd>
                <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type a command..." className="w-full bg-transparent outline-none" />
              </div>
              <ul className="mt-2 max-h-80 overflow-auto">
                {filtered.map(cmd => (
                  <li key={cmd.id}>
                    <button
                      className="w-full rounded-md px-3 py-2 text-left hover:bg-white/5 focus-ring"
                      onClick={() => { cmd.action(); setOpen(false); }}
                    >
                      {cmd.title}
                    </button>
                  </li>
                ))}
                {filtered.length === 0 && (
                  <li className="px-3 py-6 text-sm text-base-fg/60">No results</li>
                )}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}




