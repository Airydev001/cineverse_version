import { createContext, useContext, useState, ReactNode } from 'react';

export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  backdropUrl: string;
  releaseDate: string;
  duration: string;
  genres: string[];
  description: string;
  trailerUrl: string;
}

export interface Comment {
  id: number;
  user: string;
  text: string;
  timestamp: string;
}

export interface Rating {
  user: string;
  stars: number;
}

interface MovieContextType {
  movies: Movie[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  comments: { [movieId: number]: Comment[] };
  addComment: (movieId: number, user: string, text: string) => void;
  ratings: { [movieId: number]: Rating[] };
  addRating: (movieId: number, user: string, stars: number) => void;
  getAverageRating: (movieId: number) => number;
  getRecommendedMovies: (movieId?: number) => Movie[];
  getPersonalizedRecommendations: () => Movie[];
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovieContext must be used within MovieProvider');
  }
  return context;
};

const mockMovies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    posterUrl: "https://image.tmdb.org/t/p/w500/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    releaseDate: "2010-07-16",
    duration: "148 min",
    genres: ["Action", "Sci-Fi", "Thriller"],
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0"
  },
  {
    id: 2,
    title: "The Dark Knight",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg",
    releaseDate: "2008-07-18",
    duration: "152 min",
    genres: ["Action", "Crime", "Drama"],
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
  },
  {
    id: 3,
    title: "Interstellar",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/xu9zaAevzQ5nnrsXN6JcahLnG4i.jpg",
    releaseDate: "2014-11-07",
    duration: "169 min",
    genres: ["Sci-Fi", "Drama", "Adventure"],
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E"
  },
  {
    id: 4,
    title: "The Shawshank Redemption",
    posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    releaseDate: "1994-09-23",
    duration: "142 min",
    genres: ["Drama", "Crime"],
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco"
  },
  {
    id: 5,
    title: "Pulp Fiction",
    posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
    releaseDate: "1994-10-14",
    duration: "154 min",
    genres: ["Crime", "Drama"],
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqbhY"
  },
  {
    id: 6,
    title: "The Matrix",
    posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/icmmSD4vTTDKOq2vvdulafOGw93.jpg",
    releaseDate: "1999-03-31",
    duration: "136 min",
    genres: ["Action", "Sci-Fi"],
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8"
  },
  {
    id: 7,
    title: "Gladiator",
    posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/xEKGFMuJ32DvfFy2CUcXlLW7d53.jpg",
    releaseDate: "2000-05-05",
    duration: "155 min",
    genres: ["Action", "Drama", "Adventure"],
    description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    trailerUrl: "https://www.youtube.com/embed/owK1qxDselE"
  },
  {
    id: 8,
    title: "The Silence of the Lambs",
    posterUrl: "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/q3mjMXE43b2LBs6XxO2aq5gjPCB.jpg",
    releaseDate: "1991-02-14",
    duration: "118 min",
    genres: ["Horror", "Thriller", "Crime"],
    description: "A young FBI cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
    trailerUrl: "https://www.youtube.com/embed/W6Mm8Sbe__o"
  },
  {
    id: 9,
    title: "Forrest Gump",
    posterUrl: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/7c9UVPPiTPltouxRVY6N9uAI8Ba.jpg",
    releaseDate: "1994-07-06",
    duration: "142 min",
    genres: ["Drama", "Romance"],
    description: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.",
    trailerUrl: "https://www.youtube.com/embed/bLvqoHBptjg"
  },
  {
    id: 10,
    title: "The Godfather",
    posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
    releaseDate: "1972-03-24",
    duration: "175 min",
    genres: ["Crime", "Drama"],
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    trailerUrl: "https://www.youtube.com/embed/sY1S34973zA"
  },
  {
    id: 11,
    title: "Avengers: Endgame",
    posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    releaseDate: "2019-04-26",
    duration: "181 min",
    genres: ["Action", "Adventure", "Sci-Fi"],
    description: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
    trailerUrl: "https://www.youtube.com/embed/TcMBFSGVi1c"
  },
  {
    id: 12,
    title: "Parasite",
    posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    releaseDate: "2019-05-30",
    duration: "132 min",
    genres: ["Drama", "Thriller", "Comedy"],
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    trailerUrl: "https://www.youtube.com/embed/5xH0HfJHsaY"
  }
];

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [comments, setComments] = useState<{ [movieId: number]: Comment[] }>({
    1: [
      { id: 1, user: "Alice", text: "Mind-blowing masterpiece! The concept is incredible.", timestamp: "2025-11-15" },
      { id: 2, user: "Bob", text: "One of Nolan's best works. The ending still gives me chills!", timestamp: "2025-11-16" }
    ],
    2: [
      { id: 1, user: "Charlie", text: "Heath Ledger's performance was phenomenal!", timestamp: "2025-11-14" }
    ]
  });
  const [ratings, setRatings] = useState<{ [movieId: number]: Rating[] }>({
    1: [
      { user: "Alice", stars: 5 },
      { user: "Bob", stars: 5 },
      { user: "Charlie", stars: 4 }
    ],
    2: [
      { user: "Charlie", stars: 5 },
      { user: "David", stars: 5 }
    ],
    3: [
      { user: "Emma", stars: 5 }
    ]
  });

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const isFavorite = (id: number) => favorites.includes(id);

  const addComment = (movieId: number, user: string, text: string) => {
    const newComment: Comment = {
      id: Date.now(),
      user,
      text,
      timestamp: new Date().toISOString().split('T')[0]
    };
    setComments(prev => ({
      ...prev,
      [movieId]: [...(prev[movieId] || []), newComment]
    }));
  };

  const addRating = (movieId: number, user: string, stars: number) => {
    setRatings(prev => {
      const movieRatings = prev[movieId] || [];
      const existingRatingIndex = movieRatings.findIndex(r => r.user === user);
      
      let updatedRatings;
      if (existingRatingIndex !== -1) {
        updatedRatings = [...movieRatings];
        updatedRatings[existingRatingIndex] = { user, stars };
      } else {
        updatedRatings = [...movieRatings, { user, stars }];
      }
      
      return { ...prev, [movieId]: updatedRatings };
    });
  };

  const getAverageRating = (movieId: number) => {
    const movieRatings = ratings[movieId];
    if (!movieRatings || movieRatings.length === 0) return 0;
    const sum = movieRatings.reduce((acc, r) => acc + r.stars, 0);
    return sum / movieRatings.length;
  };

  // AI Recommendation: Get similar movies based on genres
  const getRecommendedMovies = (movieId?: number) => {
    if (!movieId) return [];
    
    const currentMovie = mockMovies.find(m => m.id === movieId);
    if (!currentMovie) return [];

    // Score movies based on genre similarity and ratings
    const scoredMovies = mockMovies
      .filter(m => m.id !== movieId)
      .map(movie => {
        // Calculate genre similarity (how many genres match)
        const genreMatches = movie.genres.filter(g => 
          currentMovie.genres.includes(g)
        ).length;
        
        // Get rating score
        const rating = getAverageRating(movie.id);
        
        // Combined score: genre similarity * 2 + rating
        const score = (genreMatches * 2) + rating;
        
        return { movie, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(item => item.movie);

    return scoredMovies;
  };

  // AI Recommendation: Personalized based on favorites and ratings
  const getPersonalizedRecommendations = () => {
    // Get user's favorite genres based on their favorites and high ratings
    const userPreferences: { [genre: string]: number } = {};
    
    // Analyze favorites
    favorites.forEach(favId => {
      const movie = mockMovies.find(m => m.id === favId);
      if (movie) {
        movie.genres.forEach(genre => {
          userPreferences[genre] = (userPreferences[genre] || 0) + 2;
        });
      }
    });

    // Analyze high ratings (4+ stars)
    Object.entries(ratings).forEach(([movieId, movieRatings]) => {
      const userRating = movieRatings.find(r => r.stars >= 4);
      if (userRating) {
        const movie = mockMovies.find(m => m.id === Number(movieId));
        if (movie) {
          movie.genres.forEach(genre => {
            userPreferences[genre] = (userPreferences[genre] || 0) + 1;
          });
        }
      }
    });

    // If no preferences, return top rated movies
    if (Object.keys(userPreferences).length === 0) {
      return mockMovies
        .map(movie => ({ movie, rating: getAverageRating(movie.id) }))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6)
        .map(item => item.movie);
    }

    // Score movies based on user preferences
    const scoredMovies = mockMovies
      .filter(movie => !favorites.includes(movie.id)) // Exclude already favorited
      .map(movie => {
        // Calculate preference score
        const preferenceScore = movie.genres.reduce((sum, genre) => 
          sum + (userPreferences[genre] || 0), 0
        );
        
        // Get rating score
        const ratingScore = getAverageRating(movie.id);
        
        // Combined score
        const score = preferenceScore * 0.7 + ratingScore * 0.3;
        
        return { movie, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(item => item.movie);

    return scoredMovies;
  };

  return (
    <MovieContext.Provider
      value={{
        movies: mockMovies,
        favorites,
        toggleFavorite,
        isFavorite,
        comments,
        addComment,
        ratings,
        addRating,
        getAverageRating,
        getRecommendedMovies,
        getPersonalizedRecommendations
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};