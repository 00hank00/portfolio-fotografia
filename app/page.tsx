"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { listaFotos, Foto } from '@/data/photos';
import PhotoCard from '@/components/PhotoCard';
import Lightbox from '@/components/Lightbox';

export default function Home() {
  const [fotoSeleccionada, setFotoSeleccionada] = useState<Foto | null>(null);


  const fotosDestacadas = listaFotos.slice(0, 3);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">

      {/* (PORTADA) */}
      <section className="relative h-[75vh] w-full flex items-center justify-center overflow-hidden border-b border-zinc-900">
        {/* Imagen de fondo de portada*/}
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="/images/galeria/llueve.jpg"
            alt="Portada del Portfolio"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Degradado */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-zinc-950/60 to-zinc-950 z-0" />

        {/* Contenido de portada */}
        <div className="relative z-10 text-center space-y-6 px-4 max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-zinc-400 font-mono">
            Fotografía Profesional
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-zinc-100">
            Capturando historias a través de la luz
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-md mx-auto">
            Explora el mundo desde una perspectiva diferente. Paisajes, retratos urbanos y momentos espontáneos.
          </p>
          <div className="pt-2">
            <Link
              href="/Galeria"
              className="inline-block bg-zinc-100 text-zinc-950 font-medium text-xs uppercase tracking-widest px-8 py-3.5 rounded-md hover:bg-zinc-300 transition-colors"
            >
              Ver Galería Completa
            </Link>
          </div>
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="max-w-6xl mx-auto px-8 py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Trabajos Destacados</h2>
            <p className="text-zinc-400 text-sm">Una breve selección de mis capturas más recientes.</p>
          </div>
          <Link
            href="/Galeria"
            className="text-xs uppercase tracking-wider text-zinc-400 hover:text-zinc-200 font-mono flex items-center gap-1 transition-colors group"
          >
            Ver todos los proyectos
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>


        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {fotosDestacadas.map((foto) => (
            <PhotoCard
              key={foto.id}
              foto={foto}
              onClick={() => setFotoSeleccionada(foto)}
            />
          ))}
        </div>
      </section>


      <Lightbox
        foto={fotoSeleccionada}
        onClose={() => setFotoSeleccionada(null)}
      />

    </main>
  );
}