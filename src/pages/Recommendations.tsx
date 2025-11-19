import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Star, Heart, Zap, Brain } from 'lucide-react';
import { useMovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

export default function Recommendations() {
  const { movies, getPersonalizedRecommendations, getAverageRating, favorites } = useMovieContext();

  // Personalized recommendations based on user preferences
  const personalizedRecs = getPersonalizedRecommendations();

  // Top rated movies
  const topRated = [...movies]
    .map(movie => ({ movie, rating: getAverageRating(movie.id) }))
    .filter(item => item.rating > 0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)
    .map(item => item.movie);

  // Trending (most commented/rated)
  const trending = movies.slice(0, 6);

  // Action-packed recommendations
  const actionPacked = movies
    .filter(m => m.genres.includes('Action'))
    .slice(0, 6);

  // Feel-good movies
  const feelGood = movies
    .filter(m => m.genres.includes('Comedy') || m.genres.includes('Romance'))
    .slice(0, 6);

  // Mind-bending thrillers
  const mindBending = movies
    .filter(m => m.genres.includes('Sci-Fi') || m.genres.includes('Thriller'))
    .slice(0, 6);

  const recommendationCategories = [
    {
      title: 'Personalized For You',
      description: 'Based on your favorites and ratings',
      icon: Brain,
      color: 'emerald',
      movies: personalizedRecs,
      gradient: 'from-emerald-950/50 to-transparent'
    },
    {
      title: 'Top Rated by Community',
      description: 'Highest rated movies on CineVerse',
      icon: Star,
      color: 'yellow',
      movies: topRated,
      gradient: 'from-yellow-950/30 to-transparent'
    },
    {
      title: 'Trending Now',
      description: 'What everyone is watching',
      icon: TrendingUp,
      color: 'blue',
      movies: trending,
      gradient: 'from-blue-950/30 to-transparent'
    },
    {
      title: 'Action-Packed Excitement',
      description: 'High-octane thrills and adventures',
      icon: Zap,
      color: 'orange',
      movies: actionPacked,
      gradient: 'from-orange-950/30 to-transparent'
    },
    {
      title: 'Feel-Good Favorites',
      description: 'Uplifting stories and heartwarming moments',
      icon: Heart,
      color: 'pink',
      movies: feelGood,
      gradient: 'from-pink-950/30 to-transparent'
    },
    {
      title: 'Mind-Bending Stories',
      description: 'Thought-provoking plots that challenge reality',
      icon: Sparkles,
      color: 'purple',
      movies: mindBending,
      gradient: 'from-purple-950/30 to-transparent'
    }
  ];

  const colorClasses: { [key: string]: string } = {
    emerald: 'text-emerald-500',
    yellow: 'text-yellow-500',
    blue: 'text-blue-500',
    orange: 'text-orange-500',
    pink: 'text-pink-500',
    purple: 'text-purple-500'
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-emerald-500" />
            <h1 className="text-white">AI-Powered Recommendations</h1>
          </div>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Our intelligent recommendation engine analyzes your preferences, ratings, and favorites to curate the perfect movie selections just for you.
          </p>
          
          {favorites.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 text-emerald-500 rounded-full"
            >
              <Brain className="w-5 h-5" />
              <span>Learning from your {favorites.length} favorite{favorites.length !== 1 ? 's' : ''}</span>
            </motion.div>
          )}
        </motion.div>

        {/* Recommendation Categories */}
        <div className="space-y-12">
          {recommendationCategories.map((category, categoryIndex) => {
            if (category.movies.length === 0) return null;
            
            const Icon = category.icon;
            
            return (
              <motion.section
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
                className={`bg-gradient-to-r ${category.gradient} rounded-2xl p-6 sm:p-8`}
              >
                <div className="flex items-start gap-3 mb-6">
                  <div className={`p-3 rounded-xl bg-neutral-900/50 ${colorClasses[category.color]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-white mb-1">{category.title}</h2>
                    <p className="text-neutral-400">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
                  {category.movies.map((movie, index) => (
                    <motion.div
                      key={movie.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
                    >
                      <MovieCard
                        id={movie.id}
                        title={movie.title}
                        posterUrl={movie.posterUrl}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>

        {/* AI Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 bg-gradient-to-br from-emerald-950/50 via-neutral-900 to-neutral-950 rounded-2xl p-8 border border-emerald-500/20"
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="p-4 rounded-2xl bg-emerald-500/10">
              <Brain className="w-12 h-12 text-emerald-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-3">How Our AI Works</h3>
              <div className="space-y-3 text-neutral-300">
                <p>
                  <strong className="text-emerald-500">Genre Analysis:</strong> We analyze the genres of your favorite movies to understand your preferences.
                </p>
                <p>
                  <strong className="text-emerald-500">Rating Patterns:</strong> Your ratings help us identify what makes a movie great for you.
                </p>
                <p>
                  <strong className="text-emerald-500">Similarity Matching:</strong> We find movies with similar themes, styles, and audience ratings.
                </p>
                <p>
                  <strong className="text-emerald-500">Continuous Learning:</strong> The more you interact, the better our recommendations become.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Empty State */}
        {favorites.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center bg-neutral-900 rounded-2xl p-12"
          >
            <div className="mb-6 inline-flex p-6 rounded-full bg-neutral-800">
              <Sparkles className="w-12 h-12 text-neutral-600" />
            </div>
            <h3 className="text-white mb-3">Start Building Your Profile</h3>
            <p className="text-neutral-400 max-w-md mx-auto mb-6">
              Add movies to your favorites and rate them to help our AI learn your preferences and provide personalized recommendations.
            </p>
            <a
              href="/home"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
            >
              <Heart className="w-5 h-5" />
              Explore Movies
            </a>
          </motion.div>
        )}
      </div>
    </div>
  );
}
