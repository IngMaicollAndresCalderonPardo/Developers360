import React from 'react';

const services = [
  { id:1, title: 'Ecommerce', desc: 'Tiendas en WordPress/WooCommerce' },
  { id:2, title: 'Web corporativa', desc: 'Landing pages y CMS' },
  { id:3, title: 'Apps móviles', desc: 'Kotlin / Java / Android, iOS' },
  { id:4, title: 'Mantenimiento', desc: 'Actualizaciones, migraciones y seguridad' },
];

export default function Services() {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold mb-6">Servicios</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map(s => (
          <div key={s.id} className="card">
            <h3 className="font-semibold text-lg text-indigo-800">{s.title}</h3>
            <p className="text-sm mt-2 text-indigo-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
