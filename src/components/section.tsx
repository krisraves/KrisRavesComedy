import { ReactNode } from 'react';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-10">
      <h2 className="mb-5 text-3xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
