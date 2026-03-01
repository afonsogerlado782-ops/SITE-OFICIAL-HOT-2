
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { MediaCard } from "@/components/MediaCard";
import { moviesData, getMovieCategories } from "@/data/mediaData";
import { motion, AnimatePresence } from "framer-motion";
import { BackButton } from "@/components/BackButton";

const Films = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [filteredMovies, setFilteredMovies] = useState(moviesData);
  const categories = getMovieCategories();

  useEffect(() => {
    let filtered = moviesData;

    if (searchQuery) {
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== "Todos") {
      filtered = filtered.filter(movie => movie.category === selectedCategory);
    }

    setFilteredMovies(filtered);
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-black to-gray-900 relative">
      <BackButton className="text-white hover:bg-white/10" />
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-4xl font-bold text-white">Filmes</h1>

          <SearchBar
            onSearch={setSearchQuery}
            placeholder="Buscar filmes..."
          />
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <AnimatePresence mode="wait">
          {filteredMovies.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6"
            >
              {filteredMovies.map((movie) => (
                <MediaCard
                  key={movie.id}
                  id={movie.id}
                  title={movie.title}
                  imageUrl={movie.imageUrl}
                  rating={movie.rating}
                  year={movie.year}
                  category={movie.category}
                  type="movie"
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <h2 className="text-3xl font-bold text-white/80 mb-4">Nenhum filme encontrado</h2>
              <p className="text-white/60 max-w-lg">
                Não encontramos nenhum filme que corresponda à sua busca.
                Tente outros termos ou categorias.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <StickyCTA />
      <Footer />
    </div>
  );
};

export default Films;
