// C:\Users\ingMa\source\repos\dev360-landing\src\components\CTA.jsx
import React from 'react';
import Button from './ui/Button';

export default function CTA(){
  return (
    <section id="contact" className="py-12 mt-12 bg-indigo-100/60 rounded-2xl p-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-indigo-900">¿Listo para llevar tu negocio al siguiente nivel?</h3>
          <p className="text-indigo-700 mt-1">Agenda un diagnóstico gratuito y te decimos el mejor plan.</p>
        </div>
        <Button className="bg-indigo-700 text-white hover:bg-indigo-800 transition-colors">Agenda tu diagnóstico gratis</Button>
      </div>
    </section>
  );
}
