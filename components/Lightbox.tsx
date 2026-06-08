import Image from 'next/image';
import { Foto } from '@/data/photos';

interface LightboxProps {
    foto: Foto | null;
    onClose: () => void;
}

export default function Lightbox({ foto, onClose }: LightboxProps) {

    if (!foto) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
        >
            {/* Botón de cerrar */}
            <button
                className="absolute top-6 right-6 text-zinc-400 hover:text-white text-sm font-mono tracking-widest bg-zinc-900/50 px-3 py-1.5 rounded-md border border-zinc-800"
                onClick={onClose}
            >
                ESC // CERRAR
            </button>

            {/* Contenedor de la imagen */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl h-[70vh] md:h-[80vh]"
            >
                <Image
                    src={foto.url}
                    alt={foto.titulo}
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            {/* Textos inferiores */}
            <div className="mt-4 text-center space-y-1 max-w-xl" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-medium text-zinc-100">{foto.titulo}</h2>
            </div>
        </div>
    );
}