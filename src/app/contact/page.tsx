import site from '@/content/site.json';
import { EasterEggProvider } from '@/components/easter-egg-provider';
import { ContactForm } from '@/components/contact-form';
import { Instagram, Youtube, Music2, MessageCircle, Facebook, AtSign, HeartHandshake } from 'lucide-react';

export default function ContactPage() {
  return (
    <EasterEggProvider page="contact">
      <h1 className="text-4xl font-bold">Contact</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <ContactForm />
        <section className="rounded border border-slate-700 bg-slate-900 p-4">
          <h2 className="text-2xl font-semibold">Social Links</h2>
          <ul className="mt-3 space-y-2 text-slate-300">
            <li><a className="inline-flex items-center gap-2" href={site.socials.instagram}><Instagram size={16} /> Instagram (@krisraves)</a></li>
            <li><a className="inline-flex items-center gap-2" href={site.socials.youtube}><Youtube size={16} /> YouTube</a></li>
            <li><a className="inline-flex items-center gap-2" href={site.socials.tiktok}><Music2 size={16} /> TikTok</a></li>
            <li><a className="inline-flex items-center gap-2" href={site.socials.x}><AtSign size={16} /> X</a></li>
            <li><a className="inline-flex items-center gap-2" href={site.socials.facebook}><Facebook size={16} /> Facebook</a></li>
            <li><a className="inline-flex items-center gap-2" href={site.socials.threads}><MessageCircle size={16} /> Threads</a></li>
            <li><a className="inline-flex items-center gap-2" href={site.socials.patreon}><HeartHandshake size={16} /> Patreon</a></li>
          </ul>
        </section>
      </div>
    </EasterEggProvider>
  );
}
