import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Heart, Film, Sparkles } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  const links = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/recommendations', icon: Sparkles, label: 'AI Picks' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/favorites', icon: Heart, label: 'Favorites' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Film className="w-8 h-8 text-emerald-500" />
            <span className="text-emerald-500">CineVerse</span>
          </Link>
          
          <div className="flex items-center gap-1">
            {links.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  location.pathname === path
                    ? 'bg-emerald-500/20 text-emerald-500'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}