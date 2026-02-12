import Link from 'next/link';
import { Wordmark } from './wordmark';

const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Media', '/media'],
  ['Credits', '/credits'],
  ['Shows', '/shows'],
  ['Merch', '/merch'],
  ['Contact', '/contact']
];

export function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="container-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" aria-label="Kris Raves Home">
          <Wordmark />
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-brand-500">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
