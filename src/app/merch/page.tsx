import merch from '@/content/merch.json';
import Image from 'next/image';
import { EasterEggProvider } from '@/components/easter-egg-provider';

export default function MerchPage() {
  return (
    <EasterEggProvider page="merch">
      <h1 className="text-4xl font-bold">Merch</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {merch.items.map((item) => (
          <article key={item.name} className="rounded border border-slate-700 bg-slate-900 p-4">
            <Image src={item.image} alt={item.name} width={700} height={700} className="h-72 w-full rounded object-cover" />
            <h2 className="mt-4 text-2xl font-semibold">{item.name}</h2>
            <p className="text-slate-300">{item.description}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-bold">{item.price}</span>
              <a href={item.purchaseUrl} className="rounded bg-brand-500 px-3 py-2 font-semibold hover:bg-brand-700">Buy now</a>
            </div>
          </article>
        ))}
      </div>
    </EasterEggProvider>
  );
}
