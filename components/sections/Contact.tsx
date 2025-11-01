"use client";

import { useState } from 'react';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  return (
    <section id="contact" className="mx-auto w-[min(1100px,92%)] py-20">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <form className="glass rounded-2xl p-4">
          <div className="grid gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="rounded-lg bg-white/5 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-brand/40" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="rounded-lg bg-white/5 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-brand/40" />
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" rows={5} className="rounded-lg bg-white/5 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-brand/40" />
            <button type="button" className="mt-1 rounded-lg bg-brand/20 px-4 py-2 ring-1 ring-brand/40 hover:bg-brand/30">Send</button>
          </div>
        </form>
        <div className="glass rounded-2xl p-4">
          <div className="text-sm opacity-80">Live availability</div>
          <div className="mt-2 text-sm opacity-70">Connect your calendar provider to show open slots and allow booking.</div>
          <div className="mt-4 h-48 rounded-xl bg-white/5" />
        </div>
      </div>
    </section>
  );
}




