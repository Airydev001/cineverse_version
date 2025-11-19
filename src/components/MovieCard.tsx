import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Heart } from 'lucide-react';
import { useMovieContext } from '../context/MovieContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MovieCardProps {
  id: number;
  title: string;
  posterUrl: string;
  showFavorite?: boolean;
}

export default function MovieCard({ id, title, posterUrl, showFavorite = true }: MovieCardProps) {
  const { getAverageRating, isFavorite, toggleFavorite } = useMovieContext();
  const rating = getAverageRating(id);
  const favorite = isFavorite(id);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="relative group"
    >
      <Link to={`/movie/${id}`} className="block">
        <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-neutral-900 shadow-lg">
          <ImageWithFallback
            src={posterUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {showFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(id);
              }}
              className="absolute top-2 right-2 p-2 rounded-full bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
            >
              <Heart
                className={`w-5 h-5 ${favorite ? 'fill-red-500 text-red-500' : 'text-white'}`}
              />
            </button>
          )}
        </div>
        
        <div className="mt-3">
          <h3 className="text-white line-clamp-1">{title}</h3>
          {rating > 0 && (
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span className="text-neutral-400">{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
