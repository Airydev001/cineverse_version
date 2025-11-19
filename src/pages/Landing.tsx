import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Film, Play } from 'lucide-react';
import { useMovieContext } from '../context/MovieContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Landing() {
  const navigate = useNavigate();
  const { movies } = useMovieContext();
  const featuredMovie = movies[0];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={featuredMovie.backdropUrl}
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-6">
            <Film className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-500" />
          </div>
          
          <h1 className="text-emerald-500 mb-4">CineVerse</h1>
          <p className="text-neutral-300 max-w-md mb-12">
            Discover, explore, and immerse yourself in the world of cinema. Your journey through movies starts here.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/home')}
            className="px-8 py-4 bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition-colors flex items-center gap-3 shadow-2xl shadow-emerald-500/50"
          >
            <Play className="w-6 h-6" />
            <span>Explore Movies</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-emerald-500" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
