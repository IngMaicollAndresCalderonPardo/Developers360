// C:\Users\ingMa\source\repos\dev360-landing\src\components\Footer.jsx
import React from 'react';

export default function Footer(){
  return (
    <footer className="mt-12 py-8 text-center text-sm text-indigo-600">
      <div className="container mx-auto px-6">
        <p>© {new Date().getFullYear()} Dev360 — Desarrollo, Diseño & Marketing.</p>
        <p className="mt-2">Contacto: hola@tuempresa.com — Inglés operativo — Trabajamos por SCRUM</p>
      </div>
    </footer>
  );
}
