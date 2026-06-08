"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();


    const enlaces = [
        { nombre: 'Inicio', ruta: '/' },
        { nombre: 'Galería', ruta: '/Galeria' },
        { nombre: 'Sobre Mí', ruta: '/Sobre-mi' },
        { nombre: 'Contacto', ruta: '/Contacto' },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-zinc-900/50 bg-zinc-950/70 backdrop-blur-md transition-all">
            <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">

                {/* LOGO */}
                <Link
                    href="/"
                    className="font-mono text-xs uppercase tracking-[0.3em] font-bold text-zinc-100 hover:text-zinc-300 transition-colors"
                >
                    HANK PHOTOS <span className="text-zinc-500 font-light">// STUDIO</span>
                </Link>

                {/* BOTONES DE NAVEGACIÓN */}
                <div className="flex items-center gap-1 sm:gap-2">
                    {enlaces.map((enlace) => {

                        const estaActivo = pathname === enlace.ruta;

                        return (
                            <Link
                                key={enlace.ruta}
                                href={enlace.ruta}
                                className={`relative px-4 py-2 text-[11px] font-medium uppercase tracking-widest transition-all duration-300 rounded-lg group ${estaActivo
                                    ? 'text-zinc-100 font-semibold'
                                    : 'text-zinc-400 hover:text-zinc-200'
                                    }`}
                            >
                                {/* Texto del botón */}
                                <span className="relative z-10">{enlace.nombre}</span>

                                {/* EFECTO HOVER */}
                                <span className="absolute inset-0 z-0 bg-zinc-900/50 rounded-lg scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-out" />

                                {/* INDICADOR DE PÁGINA ACTIVA*/}
                                {estaActivo && (
                                    <span className="absolute bottom-1.5 left-4 right-4 h-[1px] bg-zinc-400 rounded-full animate-fade-in" />
                                )}
                            </Link>
                        );
                    })}
                </div>

            </div>
        </nav>
    );
}