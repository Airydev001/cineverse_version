import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { useMovieContext, Movie } from '../context/MovieContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MovieCarouselProps {
  movies: Movie[];
}

export default function MovieCarousel({ movies }: MovieCarouselProps) {
  const { getAverageRating } = useMovieContext();

  return (
    <div className="relative">
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
        {movies.map((movie, index) => {
          const rating = getAverageRating(movie.id);
          return (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 snap-start"
            >
              <Link to={`/movie/${movie.id}`} className="block group">
                <div className="relative w-[280px] sm:w-[320px] aspect-video rounded-xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src={movie.backdropUrl}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white mb-2 line-clamp-2">{movie.title}</h3>
                    {rating > 0 && (
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                        <span className="text-white">{rating.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
