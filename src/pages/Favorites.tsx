import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { useMovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

export default function Favorites() {
  const { movies, favorites } = useMovieContext();
  const favoriteMovies = movies.filter(movie => favorites.includes(movie.id));

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-white mb-2">My Favorites</h1>
          <p className="text-neutral-400">
            {favoriteMovies.length} {favoriteMovies.length === 1 ? 'movie' : 'movies'} saved
          </p>
        </motion.div>

        {favoriteMovies.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="mb-6 p-8 rounded-full bg-neutral-900">
              <Heart className="w-16 h-16 text-neutral-700" />
            </div>
            <h2 className="text-white mb-2">No favorites yet</h2>
            <p className="text-neutral-400 text-center max-w-md">
              Start adding movies to your favorites by clicking the heart icon on any movie card
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
          >
            {favoriteMovies.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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
        )}
      </div>
    </div>
  );
}
