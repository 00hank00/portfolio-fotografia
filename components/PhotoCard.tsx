import Image from 'next/image';
import { Foto } from '@/data/photos';


interface PhotoCardProps {
    foto: Foto;
    onClick: () => void;
}

export default function PhotoCard({ foto, onClick }: PhotoCardProps) {
    return (
        <div
            onClick={onClick}
            className="group relative aspect-square overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 cursor-pointer"
        >
            <Image
                src={foto.url}
                alt={foto.titulo}
                fill
                sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* información */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <p className="text-base font-semibold text-white">{foto.titulo}</p>
                <span className="inline-block mt-2 text-[10px] uppercase tracking-wider bg-zinc-800 border border-zinc-700 text-zinc-300 px-2 py-0.5 rounded font-mono w-max">
                    {foto.categoria}
                </span>
            </div>
        </div>
    );
}