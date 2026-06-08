import Image from 'next/image';

export default function ContactoPage() {
    return (
        <main className="relative min-h-screen bg-zinc-950 px-8 py-16 text-zinc-100 flex items-center overflow-hidden">


            {/* CAPA DE FONDO */}

            <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
                <div className="relative w-[140%] h-[140%] opacity-10 blur-[130px] saturate-150">
                    <Image
                        src="/images/avatar.jpg"
                        alt="Efecto de luz de fondo"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_#09090b_85%)]" />
            </div>


            {/* CONTENIDO PRINCIPAL */}
            <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 w-full items-center">

                {/* TEXTOS PRINCIPALES */}
                <div className="space-y-4">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-mono">
                        ¿Tienes un proyecto en mente?
                    </span>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl leading-none">
                        Creemos algo juntos
                    </h1>
                    <p className="text-zinc-400 max-w-sm leading-relaxed text-base">
                        Si buscas sesiones de fotos, colaboraciones o simplemente quieres adquirir alguna de mis impresiones, no dudes en escribirme.
                    </p>
                </div>

                {/*  CONTACTO  */}
                <div className="space-y-4">

                    {/* Tarjeta de Email */}
                    <a
                        href="mailto:tuemail@ejemplo.com"
                        className="block p-6 rounded-2xl bg-zinc-900/30 border border-zinc-900/60 backdrop-blur-md hover:border-zinc-800 hover:bg-zinc-900/50 transition-all duration-300 group"
                    >
                        <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block mb-1">
                            Email directo
                        </span>
                        <span className="text-xl sm:text-2xl font-medium tracking-tight text-zinc-200 group-hover:text-white transition-colors block break-all">
                            oohankoo@hotmail.com
                        </span>
                    </a>

                    {/* Tarjeta de Ubicación */}
                    <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-900/60 backdrop-blur-md">
                        <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block mb-1">
                            Ubicación
                        </span>
                        <span className="text-base font-medium text-zinc-300">
                            Madrid, España
                        </span>
                    </div>

                    {/* Tarjeta de Redes Sociales */}
                    <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-900/60 backdrop-blur-md space-y-3">
                        <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">
                            Encuéntrame en
                        </span>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-widest font-medium">
                            <a
                                href="https://www.instagram.com/hank_photos/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-zinc-400 hover:text-white transition-colors py-1"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>

                </div>

            </div>
        </main>
    );
}