
// Sample data for films and series
export type MediaItem = {
  id: string;
  title: string;
  imageUrl: string;
  rating: number;
  year: string;
  category: string;
  type: "movie" | "series";
};

export const moviesData: MediaItem[] = [
  {
    id: "movie-1",
    title: "Amor Sem Limites",
    imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop",
    rating: 4.7,
    year: "2023",
    category: "Romance",
    type: "movie"
  },
  {
    id: "movie-2",
    title: "Corrida Mortal",
    imageUrl: "https://images.unsplash.com/photo-1618609378039-b572f64c5b42?w=800&auto=format&fit=crop",
    rating: 4.2,
    year: "2022",
    category: "Ação",
    type: "movie"
  },
  {
    id: "movie-3",
    title: "Universo Paralelo",
    imageUrl: "https://images.unsplash.com/photo-1446941303752-a64bb1048d54?w=800&auto=format&fit=crop",
    rating: 4.5,
    year: "2023",
    category: "Ficção",
    type: "movie"
  },
  {
    id: "movie-4",
    title: "Pesadelo Noturno",
    imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&auto=format&fit=crop",
    rating: 4.0,
    year: "2021",
    category: "Terror",
    type: "movie"
  },
  {
    id: "movie-5",
    title: "Sonhos de Verão",
    imageUrl: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&auto=format&fit=crop",
    rating: 4.8,
    year: "2023",
    category: "Romance",
    type: "movie"
  },
  {
    id: "movie-6",
    title: "Conspiração Global",
    imageUrl: "https://images.unsplash.com/photo-1536963901795-4b8d50210d32?w=800&auto=format&fit=crop",
    rating: 4.3,
    year: "2022",
    category: "Suspense",
    type: "movie"
  },
  {
    id: "movie-7",
    title: "Labirinto do Medo",
    imageUrl: "https://images.unsplash.com/photo-1543489816-c87b0f5050a9?w=800&auto=format&fit=crop",
    rating: 4.4,
    year: "2023",
    category: "Terror",
    type: "movie"
  },
  {
    id: "movie-8",
    title: "Nova Terra",
    imageUrl: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800&auto=format&fit=crop",
    rating: 4.6,
    year: "2022",
    category: "Ficção",
    type: "movie"
  }
];

export const seriesData: MediaItem[] = [
  {
    id: "series-1",
    title: "Fronteiras",
    imageUrl: "https://images.unsplash.com/photo-1511875762315-c773eb98eec0?w=800&auto=format&fit=crop",
    rating: 4.9,
    year: "2023",
    category: "Drama",
    type: "series"
  },
  {
    id: "series-2",
    title: "Último Suspiro",
    imageUrl: "https://images.unsplash.com/photo-1497124401559-3e75ec2ed794?w=800&auto=format&fit=crop",
    rating: 4.4,
    year: "2022",
    category: "Suspense",
    type: "series"
  },
  {
    id: "series-3",
    title: "Código Secreto",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop",
    rating: 4.6,
    year: "2023",
    category: "Ficção",
    type: "series"
  },
  {
    id: "series-4",
    title: "Dinastia",
    imageUrl: "https://images.unsplash.com/photo-1562592619-908c335abaed?w=800&auto=format&fit=crop",
    rating: 4.3,
    year: "2021",
    category: "Drama",
    type: "series"
  },
  {
    id: "series-5",
    title: "Sob a Luz da Lua",
    imageUrl: "https://images.unsplash.com/photo-1535090467336-9501f96eef89?w=800&auto=format&fit=crop",
    rating: 4.7,
    year: "2023",
    category: "Romance",
    type: "series"
  },
  {
    id: "series-6",
    title: "Investigação Criminal",
    imageUrl: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=800&auto=format&fit=crop",
    rating: 4.5,
    year: "2022",
    category: "Policial",
    type: "series"
  },
  {
    id: "series-7",
    title: "Império das Sombras",
    imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop",
    rating: 4.2,
    year: "2021",
    category: "Fantasia",
    type: "series"
  },
  {
    id: "series-8",
    title: "Conexão Perigosa",
    imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&auto=format&fit=crop",
    rating: 4.8,
    year: "2023",
    category: "Suspense",
    type: "series"
  }
];

export const getMovieCategories = (): string[] => {
  return [...new Set(moviesData.map(movie => movie.category))];
};

export const getSeriesCategories = (): string[] => {
  return [...new Set(seriesData.map(series => series.category))];
};
