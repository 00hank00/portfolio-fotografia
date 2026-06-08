import Image from 'next/image';

export default function SobreMiPage() {
    const especialidades = [
        {
            disciplina: "Fotografía Deportiva",
            descripcion: "Congelando la acción, la velocidad y la emoción en el momento exacto."
        },
        {
            disciplina: "Urbana y Street Photography",
            descripcion: "Explorando la arquitectura, el juego de luces de la ciudad y las escenas cotidianas."
        },
        {
            disciplina: "Retratos y Modelaje",
            descripcion: "Enfoque en la dirección, la expresión y el manejo estético de la iluminación."
        },
        {
            disciplina: "Naturaleza y Animales",
            descripcion: "Capturando la esencia del mundo salvaje, texturas y paisajes naturales con paciencia."
        },
    ];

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
            {/* ========================================================================= */}

            {/* CONTENIDO PRINCIPAL */}
            <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* FOTO */}
                <div className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl">
                    <Image
                        src="/images/avatar.jpg"
                        alt="Fotógrafo"
                        fill
                        priority
                        className="object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                    />
                </div>

                {/* TEXTO */}
                <div className="space-y-8">
                    <div className="space-y-3">
                        <span className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-mono">
                            Detrás del lente
                        </span>
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                            Hola, soy Juan Camilo
                        </h1>
                        <p className="text-zinc-400 leading-relaxed pt-2">
                            Llevo más de 5 años explorando el mundo a través de mi cámara. Lo que empezó como una curiosidad por capturar mi entorno se convirtió en una obsesión por contar historias sin usar palabras, adaptándome a cualquier escenario o disciplina.
                        </p>
                        <p className="text-zinc-400 leading-relaxed">
                            No me gusta encasillarme en un solo estilo; creo que la belleza y el reto técnico se encuentran tanto en la velocidad de un evento deportivo como en la paciencia que exige un retrato de fauna salvaje.
                        </p>
                    </div>

                    <hr className="border-zinc-950" />

                    {/* Especialidades */}
                    <div className="space-y-4">
                        <h2 className="text-lg font-semibold tracking-tight text-zinc-350">
                            Especialidades y Enfoque
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {especialidades.map((item, index) => (
                                <div
                                    key={index}
                                    className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-900/60 backdrop-blur-md flex flex-col space-y-1 hover:border-zinc-800 transition-colors"
                                >
                                    <span className="text-xs font-semibold text-zinc-200">
                                        {item.disciplina}
                                    </span>
                                    <span className="text-xs text-zinc-400 leading-relaxed">
                                        {item.descripcion}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </main>
    );
}