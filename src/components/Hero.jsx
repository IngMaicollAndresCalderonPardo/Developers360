// Hero.jsx
import React, { useState, useEffect } from 'react';
import Button from './ui/Button';
import { circles } from '../data/skills';

export default function Hero() {
  const radius = 200; // distancia desde el centro
  const circleSize = 125; // tamaño de los círculos
  const rotationSpeed = 0.005; // velocidad de rotación (más pequeño = más lento)

  const [angles, setAngles] = useState(circles.map((_, i) => (i / circles.length) * 2 * Math.PI));

  useEffect(() => {
    const id = requestAnimationFrame(function rotate() {
      setAngles((prev) => prev.map((a) => a + rotationSpeed));
      requestAnimationFrame(rotate);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <header className="py-14">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-8">
        {/* Texto */}
        <div className="lg:w-1/2">
          <h1 className="text-3xl lg:text-5xl font-extrabold leading-tight text-indigo-900 text-glow">
            Mantenimiento y creación de sitios web.
          </h1>
          <p className="mt-4 text-lg text-indigo-700">
            Optimiza, asegura y moderniza tu página con soporte experto y resultados garantizados.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <Button>Solicita tu diagnóstico gratis</Button>
            <a href="#contact" className="text-indigo-700 underline">
              Ver precios y servicios
            </a>
          </div>

          <p className="mt-6 text-sm text-indigo-600">
            Somos developers 360: e-commerce, apps, backend, frontend y marketing. Equipo ágil (SCRUM), soporte y outsourcing.
          </p>
        </div>

        {/* Círculos */}
        <div className="lg:w-1/2 relative h-[450px]">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Mockup central */}
            <div className="bg-white/70 rounded-2xl p-6 shadow-lg w-64 text-center z-10">
              <p className="font-semibold text-indigo-800">Equipo 4 devs • 2 diseño • 2 marketing</p>
              <p className="text-sm text-indigo-600 mt-2">+3 años de experiencia — Inglés básico/operativo</p>
            </div>

            {/* Círculos alrededor */}
            {circles.map((s, i) => {
              const angle = angles[i];
              const x = radius * Math.cos(angle);
              const y = radius * Math.sin(angle);

              return (
                <div
                  key={s.id}
                  className="sphere flex items-center justify-center text-white text-2xl font-bold shadow-xl absolute"
                  style={{
                    width: circleSize,
                    height: circleSize,
                    borderRadius: '9999px',
                    background:
                      s.color ||
                      'radial-gradient(circle at 30% 25%, rgba(255,110,180,0.95), rgba(91,43,234,0.95))',
                    top: `calc(50% + ${y}px)`,
                    left: `calc(50% + ${x}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div className="flex flex-col items-center text-center px-2">
                    <span className="text-4xl">{s.icon}</span>
                    <span className="text-xs font-semibold mt-1">{s.title}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
