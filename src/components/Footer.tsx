import { Film, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Film className="w-8 h-8 text-emerald-500" />
              <span className="text-emerald-500">CineVerse</span>
            </div>
            <p className="text-neutral-400">
              Discover and explore the world of cinema with AI-powered recommendations.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/home" className="text-neutral-400 hover:text-emerald-500 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/search" className="text-neutral-400 hover:text-emerald-500 transition-colors">
                  Search
                </a>
              </li>
              <li>
                <a href="/favorites" className="text-neutral-400 hover:text-emerald-500 transition-colors">
                  Favorites
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Attribution */}
          <div>
            <h4 className="text-white mb-4">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-emerald-500 transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-emerald-500 transition-colors"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-emerald-500 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            <div className="text-neutral-400">
              <p className="mb-2">Powered by TMDB</p>
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 rounded hover:bg-neutral-800 transition-colors"
              >
                <img
                  src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"
                  alt="TMDB"
                  className="h-4"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-6 text-center text-neutral-500">
          <p>&copy; 2025 CineVerse. All rights reserved. Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
