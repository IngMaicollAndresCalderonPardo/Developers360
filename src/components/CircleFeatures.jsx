// C:\Users\ingMa\source\repos\dev360-landing\src\components\CircleFeatures.jsx
import React from 'react';
import { circles } from '../data/skills';

export default function CircleFeatures(){
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold mb-6">Nos destacamos en</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
        {circles.map(c => (
          <div key={c.id} className="flex flex-col items-center">
            <div className="w-36 h-36 rounded-full flex items-center justify-center text-4xl text-white shadow-xl"
                 style={{
                   background: 'radial-gradient(circle at 30% 25%, rgba(255,110,180,0.95), rgba(91,43,234,0.95))'
                 }}>
              <span aria-hidden>{c.icon}</span>
            </div>
            <h3 className="mt-4 font-semibold text-indigo-800">{c.title}</h3>
            <p className="text-sm text-indigo-600">{c.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
