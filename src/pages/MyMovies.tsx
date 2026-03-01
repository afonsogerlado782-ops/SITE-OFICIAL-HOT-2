
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Play, Heart, Clock, Star } from "lucide-react";
import { BackButton } from "@/components/BackButton";

interface Movie {
  id: string;
  title: string;
  category: string;
  image: string;
  rating: number;
  year: number;
}

const MyMovies = () => {
  const { currentUser, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);
  const [recentlyWatched, setRecentlyWatched] = useState<Movie[]>([]);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    // Mock data - in a real app, this would come from an API
    setFavorites([
      {
        id: "m1",
        title: "Vingadores: Ultimato",
        category: "Ação/Aventura",
        image: "https://via.placeholder.com/300x450",
        rating: 4.9,
        year: 2019
      },
      {
        id: "m2",
        title: "Interestelar",
        category: "Ficção Científica",
        image: "https://via.placeholder.com/300x450",
        rating: 4.8,
        year: 2014
      },
      {
        id: "m3",
        title: "Pulp Fiction",
        category: "Crime/Drama",
        image: "https://via.placeholder.com/300x450",
        rating: 4.7,
        year: 1994
      }
    ]);

    setWatchLater([
      {
        id: "m4",
        title: "O Poderoso Chefão",
        category: "Crime/Drama",
        image: "https://via.placeholder.com/300x450",
        rating: 4.9,
        year: 1972
      },
      {
        id: "m5",
        title: "Matrix",
        category: "Ação/Ficção Científica",
        image: "https://via.placeholder.com/300x450",
        rating: 4.7,
        year: 1999
      }
    ]);

    setRecentlyWatched([
      {
        id: "m6",
        title: "Senhor dos Anéis",
        category: "Fantasia/Aventura",
        image: "https://via.placeholder.com/300x450",
        rating: 4.8,
        year: 2001
      },
      {
        id: "m7",
        title: "Batman: O Cavaleiro das Trevas",
        category: "Ação/Drama",
        image: "https://via.placeholder.com/300x450",
        rating: 4.9,
        year: 2008
      }
    ]);
  }, [isLoggedIn, navigate]);

  const MovieCard = ({ movie }: { movie: Movie }) => (
    <div className="relative group rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-[250px] object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent group-hover:from-black/90 transition-all duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold truncate">{movie.title}</h3>
          <div className="flex items-center gap-2 text-sm text-white/70 mt-1">
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.category}</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
            <span className="text-white text-sm">{movie.rating}</span>
          </div>
          <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="sm" className="w-full gap-1">
              <Play className="h-4 w-4" />
              Assistir
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-black to-gray-900 relative">
      <BackButton className="text-white hover:bg-white/10" />
      <Header />

      <div className="container mx-auto px-4 py-12 flex-grow">
        <h1 className="text-3xl font-bold text-white mb-8">Minha Biblioteca</h1>

        <Tabs defaultValue="favorites" className="w-full">
          <TabsList className="mb-8 bg-black/20 backdrop-blur-sm border border-white/10">
            <TabsTrigger value="favorites" className="gap-2">
              <Heart className="h-4 w-4" />
              <span>Favoritos</span>
            </TabsTrigger>
            <TabsTrigger value="watchLater" className="gap-2">
              <Clock className="h-4 w-4" />
              <span>Assistir Depois</span>
            </TabsTrigger>
            <TabsTrigger value="recentlyWatched" className="gap-2">
              <Play className="h-4 w-4" />
              <span>Assistidos Recentemente</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="favorites">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {favorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="watchLater">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {watchLater.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="recentlyWatched">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {recentlyWatched.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default MyMovies;
