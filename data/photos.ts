
export interface Foto {
    id: string;
    titulo: string;
    categoria: 'paisaje' | 'retrato' | 'urbana' | 'Diferente';
    url: string;
}

// lista de fotos 
export const listaFotos: Foto[] = [
    {
        id: '1',
        titulo: 'pequeña libertad',
        categoria: 'Diferente',
        url: '/images/galeria/libertad.jpg',
    },
    {
        id: '2',
        titulo: 'la comida esta lista',
        categoria: 'Diferente',
        url: '/images/galeria/corazon.jpg',
    },
    {
        id: '3',
        titulo: 'guerrero',
        categoria: 'retrato',
        url: '/images/galeria/guerrero.jpg',
    },
    {
        id: '4',
        titulo: 'calma',
        categoria: 'retrato',
        url: '/images/galeria/green.jpg',
    },
    {
        id: '5',
        titulo: 'llueve',
        categoria: 'urbana',
        url: '/images/galeria/llueve.jpg',
    },
    {
        id: '6',
        titulo: 'gran navidad',
        categoria: 'Diferente',
        url: '/images/galeria/gran-navidad.jpg',
    },
    {
        id: '7',
        titulo: 'vuela',
        categoria: 'urbana',
        url: '/images/galeria/vuela.jpg',
    },
    {
        id: '8',
        titulo: 'hambre',
        categoria: 'Diferente',
        url: '/images/galeria/hambre-salvaje.jpg',
    },
    {
        id: '9',
        titulo: 'equilibrio',
        categoria: 'paisaje',
        url: '/images/galeria/equilibrio.jpg',
    },
    {
        id: '10',
        titulo: 'ballena',
        categoria: 'paisaje',
        url: '/images/galeria/ballena.jpg',
    },
    {
        id: '11',
        titulo: 'calma',
        categoria: 'retrato',
        url: '/images/galeria/calma.jpg',
    },
    {
        id: '12',
        titulo: 'red',
        categoria: 'retrato',
        url: '/images/galeria/red.jpg',
    },
    {
        id: '13',
        titulo: 'luz',
        categoria: 'urbana',
        url: '/images/galeria/luz.jpg',
    },
];