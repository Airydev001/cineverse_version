import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { useMovieContext } from '../context/MovieContext';
import MovieCarousel from '../components/MovieCarousel';
import MovieCard from '../components/MovieCard';

const genres = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'Crime', 'Thriller', 'Romance', 'Adventure'];

export default function Home() {
  const { movies, getPersonalizedRecommendations } = useMovieContext();
  const [selectedGenre, setSelectedGenre] = useState('All');

  const trendingMovies = movies.slice(0, 5);
  const recommendedMovies = getPersonalizedRecommendations();
  
  const filteredMovies = selectedGenre === 'All'
    ? movies
    : movies.filter(movie => movie.genres.includes(selectedGenre));

  return (
    <div className="min-h-screen pb-16">
      {/* Trending Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white mb-6"
          >
            Trending Now
          </motion.h2>
          <MovieCarousel movies={trendingMovies} />
        </div>
      </section>

      {/* AI Recommendations Section */}
      {recommendedMovies.length > 0 && (
        <section className="px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-r from-emerald-950/30 to-transparent">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 mb-6"
            >
              <Sparkles className="w-6 h-6 text-emerald-500" />
              <h2 className="text-white">AI Recommendations For You</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
            >
              {recommendedMovies.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <MovieCard
                    id={movie.id}
                    title={movie.title}
                    posterUrl={movie.posterUrl}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Genre Filter */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedGenre === genre
                    ? 'bg-emerald-500 text-white'
                    : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                {genre}
              </button>
            ))}
          </motion.div>

          {/* Movies Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-white mb-6">
              {selectedGenre === 'All' ? 'All Movies' : `${selectedGenre} Movies`}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  title={movie.title}
                  posterUrl={movie.posterUrl}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}