// Definimos los tipos de categorías permitidas + la opción 'todas'
type CategoriaFiltro = 'todas' | 'paisaje' | 'retrato' | 'urbana' | 'Diferente';

interface CategoryFiltersProps {
    categoriaActiva: CategoriaFiltro;
    onCambiarCategoria: (categoria: CategoriaFiltro) => void;
}

export default function CategoryFilters({ categoriaActiva, onCambiarCategoria }: CategoryFiltersProps) {

    const categorias: { id: CategoriaFiltro; nombre: string }[] = [
        { id: 'todas', nombre: 'Todas' },
        { id: 'paisaje', nombre: 'Paisajes' },
        { id: 'retrato', nombre: 'Retratos' },
        { id: 'urbana', nombre: 'Urbana' },
        { id: 'Diferente', nombre: 'Diferente' },
    ];

    return (
        <div className="flex flex-wrap gap-2 pb-4">
            {categorias.map((cat) => {
                const isActive = categoriaActiva === cat.id;

                return (
                    <button
                        key={cat.id}
                        onClick={() => onCambiarCategoria(cat.id)}
                        className={`px-4 py-1.5 text-xs font-medium uppercase tracking-wider rounded-full border transition-all duration-200 ${isActive
                            ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                            : 'bg-transparent text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-600'
                            }`}
                    >
                        {cat.nombre}
                    </button>
                );
            })}
        </div>
    );
}