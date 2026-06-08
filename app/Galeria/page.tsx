"use client";

import { useState } from 'react';
import Image from 'next/image';
import { listaFotos, Foto } from '@/data/photos';
import PhotoCard from '@/components/PhotoCard';
import Lightbox from '@/components/Lightbox';
import CategoryFilters from '@/components/CategoryFilters';

type CategoriaFiltro = 'todas' | 'paisaje' | 'retrato' | 'urbana' | 'Diferente';

export default function GaleriaPage() {
    const [fotoSeleccionada, setFotoSeleccionada] = useState<Foto | null>(null);
    const [categoriaActiva, setCategoriaActiva] = useState<CategoriaFiltro>('todas');

    const fotosFiltradas = listaFotos.filter((foto) => {
        if (categoriaActiva === 'todas') return true;
        return foto.categoria === categoriaActiva;
    });


    const fotoFondo = listaFotos[0]?.url || '/images/galeria/paisaje1.jpg';

    return (

        <main className="relative min-h-screen bg-zinc-950 p-8 text-zinc-100 overflow-hidden">


            {/* CAPA DE FONDO: */}

            <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
                <div className="relative w-[140%] h-[140%] opacity-10 blur-[130px] saturate-150">
                    <Image
                        src={fotoFondo}
                        alt="Efecto de luz de fondo"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_#09090b_85%)]" />
            </div>


            {/* CONTENIDO PRINCIPAL */}
            <div className="relative z-10 max-w-6xl mx-auto space-y-8">

                {/* Cabecera */}
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Mi Galería</h1>
                    <p className="text-zinc-400">Una colección de mis momentos e historias favoritas capturadas a través del lente.</p>
                </div>

                {/* Botones de filtro */}
                <CategoryFilters
                    categoriaActiva={categoriaActiva}
                    onCambiarCategoria={setCategoriaActiva}
                />

                {/* Cuadrícula de fotos */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {fotosFiltradas.map((foto) => (
                        <PhotoCard
                            key={foto.id}
                            foto={foto}
                            onClick={() => setFotoSeleccionada(foto)}
                        />
                    ))}
                </div>
            </div>

            {/* Visor a pantalla completa */}
            <Lightbox
                foto={fotoSeleccionada}
                onClose={() => setFotoSeleccionada(null)}
            />
        </main>
    );
}