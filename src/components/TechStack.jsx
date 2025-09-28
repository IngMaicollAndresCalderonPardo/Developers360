import React from 'react';
import { techs } from '../data/skills';

export default function TechStack() {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold mb-6 text-center">Tecnologías</h2>

      <div className="flex flex-wrap justify-center gap-6">
        {techs.map(t => (
          <div
            key={t.name}
            className="flex flex-col items-center justify-center w-28 h-28 rounded-full shadow-lg text-white text-lg font-semibold"
            style={{ background: t.color }}
          >
            <span className="text-3xl">{t.icon}</span>
            <span className="mt-2 text-sm">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
