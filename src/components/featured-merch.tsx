import merch from '@/content/merch.json';
import Image from 'next/image';

export function FeaturedMerch() {
  const featured = merch.items.filter((item) => item.featured);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {featured.map((item) => (
        <article key={item.name} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
          <Image src={item.image} alt={item.name} width={500} height={500} className="h-56 w-full rounded object-cover" />
          <h3 className="mt-4 text-xl font-semibold">{item.name}</h3>
          <p className="text-slate-300">{item.description}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-bold">{item.price}</span>
            <a href={item.purchaseUrl} className="rounded bg-brand-500 px-3 py-1 font-semibold hover:bg-brand-700">Buy</a>
          </div>
        </article>
      ))}
    </div>
  );
}
