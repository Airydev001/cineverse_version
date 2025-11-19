import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, ArrowLeft, Heart, Sparkles } from 'lucide-react';
import { useMovieContext } from '../context/MovieContext';
import StarRating from '../components/StarRating';
import CommentSection from '../components/CommentSection';
import MovieCard from '../components/MovieCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movies, getAverageRating, addRating, isFavorite, toggleFavorite, getRecommendedMovies } = useMovieContext();
  const [userRating, setUserRating] = useState(0);
  const [username, setUsername] = useState('');
  
  const movie = movies.find(m => m.id === Number(id));
  const recommendedMovies = movie ? getRecommendedMovies(movie.id) : [];

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-neutral-400">Movie not found</p>
      </div>
    );
  }

  const averageRating = getAverageRating(movie.id);
  const favorite = isFavorite(movie.id);

  const handleRating = (stars: number) => {
    if (username.trim()) {
      setUserRating(stars);
      addRating(movie.id, username, stars);
    } else {
      alert('Please enter your name first');
    }
  };

  return (
    <div className="min-h-screen pb-16">
      {/* Hero Section */}
      <div className="relative h-[60vh] sm:h-[70vh]">
        <ImageWithFallback
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" />
        
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 p-3 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={() => toggleFavorite(movie.id)}
          className="absolute top-4 right-4 p-3 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors"
        >
          <Heart className={`w-6 h-6 ${favorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Poster */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="aspect-[2/3] rounded-xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-white mb-4">{movie.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 text-neutral-400 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{movie.releaseDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{movie.duration}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genres.map(genre => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-emerald-500/20 text-emerald-500 rounded-full"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {averageRating > 0 && (
                <div className="flex items-center gap-3 mb-6">
                  <StarRating rating={averageRating} size="lg" />
                  <span className="text-neutral-400">
                    {averageRating.toFixed(1)} average rating
                  </span>
                </div>
              )}
            </motion.div>

            {/* Synopsis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-neutral-900 rounded-xl p-6"
            >
              <h3 className="text-white mb-3">Synopsis</h3>
              <p className="text-neutral-300 leading-relaxed">{movie.description}</p>
            </motion.div>

            {/* Trailer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-neutral-900 rounded-xl p-6"
            >
              <h3 className="text-white mb-4">Trailer</h3>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src={movie.trailerUrl}
                  title={`${movie.title} Trailer`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>

            {/* Rate This Movie */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-neutral-900 rounded-xl p-6"
            >
              <h3 className="text-white mb-4">Rate This Movie</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-neutral-800 text-white rounded-lg px-4 py-3 border border-neutral-700 focus:border-emerald-500 focus:outline-none transition-colors"
                />
                <div className="flex items-center gap-4">
                  <StarRating
                    rating={userRating}
                    onRate={handleRating}
                    interactive
                    size="lg"
                  />
                  {userRating > 0 && (
                    <span className="text-emerald-500">
                      You rated this {userRating} star{userRating !== 1 ? 's' : ''}!
                    </span>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Comments */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-neutral-900 rounded-xl p-6"
            >
              <CommentSection movieId={movie.id} />
            </motion.div>
          </div>
        </div>

        {/* Similar Movies - AI Recommendations */}
        {recommendedMovies.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-emerald-500" />
              <h2 className="text-white">You Might Also Like</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {recommendedMovies.map((recMovie, index) => (
                <motion.div
                  key={recMovie.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                >
                  <MovieCard
                    id={recMovie.id}
                    title={recMovie.title}
                    posterUrl={recMovie.posterUrl}
                  />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}