import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import { Linkedin, Twitter } from 'lucide-react';
import profilePicture from '../assets/profile_picture_linkedin.webp';

const navItems = [
  { path: '/about', label: 'About' },
  { path: '/featured', label: 'Featured' },
  { path: '/writings', label: 'Writings' },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-neutral-100 py-6 md:py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between">
            <div className="flex items-center mb-6 md:mb-0">
              <Link
                to="/about"
                className="block w-16 h-16 rounded-full overflow-hidden mr-4 hover:opacity-80 transition-opacity duration-200"
              >
                <img src={profilePicture} fetchpriority="high" alt="Sid Ekale" className="w-full h-full object-cover" />
              </Link>
              <div className="text-center md:text-left">
                <h1 className="text-2xl md:text-3xl font-heading font-medium text-neutral-900 mb-2">
                  <Link to="/about" className="hover:text-neutral-600 transition-colors duration-200">
                    Sid Ekale
                  </Link>
                </h1>
                <p className="text-neutral-700 text-sm mb-3">Applied AI · Healthcare & Life Sciences</p>
                <div className="flex justify-center md:justify-start space-x-3">
                  <a
                    href="https://www.linkedin.com/in/siddhantekale/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-neutral-500 hover:text-neutral-900 transition-colors duration-200"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://x.com/sidekale"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X (Twitter)"
                    className="text-neutral-500 hover:text-neutral-900 transition-colors duration-200"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
            <nav className="flex space-x-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-neutral-900 border-b-2 border-neutral-900'
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
