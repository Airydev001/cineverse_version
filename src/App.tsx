import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext';
import Landing from './pages/Landing';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';
import Search from './pages/Search';
import Recommendations from './pages/Recommendations';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App() {
  return (
    <Router>
      <MovieProvider>
        <div className="min-h-screen bg-neutral-950 text-white">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/*" element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/home" element={<Home />} />
                  <Route path="/recommendations" element={<Recommendations />} />
                  <Route path="/movie/:id" element={<MovieDetails />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/search" element={<Search />} />
                </Routes>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </MovieProvider>
    </Router>
  );
}