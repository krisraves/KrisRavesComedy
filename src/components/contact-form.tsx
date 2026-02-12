'use client';

import { FormEvent, useState } from 'react';
import site from '@/content/site.json';

export function ContactForm() {
  const [status, setStatus] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) });
      const json = await res.json();
      setStatus(json.message || 'Sent.');
      if (res.ok) form.reset();
    } catch {
      setStatus(`Could not send. Use mailto: ${site.bookingEmail}`);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded border border-slate-700 bg-slate-900 p-4">
      <label className="block">Name<input name="name" className="mt-1 w-full rounded border border-slate-600 bg-slate-950 p-2" required /></label>
      <label className="block">Email<input type="email" name="email" className="mt-1 w-full rounded border border-slate-600 bg-slate-950 p-2" required /></label>
      <label className="block">Message<textarea name="message" className="mt-1 w-full rounded border border-slate-600 bg-slate-950 p-2" rows={5} required /></label>
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <button className="rounded bg-brand-500 px-4 py-2 font-semibold hover:bg-brand-700">Send</button>
      <p className="text-sm text-slate-300">{status || `Fallback: mailto:${site.bookingEmail}`}</p>
    </form>
  );
}
