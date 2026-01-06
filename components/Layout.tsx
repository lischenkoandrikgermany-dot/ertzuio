import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Menu, X, Music, Youtube } from 'lucide-react';
import { NAV_LINKS, OFFICIAL_CHANNELS, SEO_PHRASES } from '../constants';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen flex flex-col bg-ua-dark text-slate-100">
      {/* Header */}
      <header className="bg-ua-dark/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <NavLink to="/" className="flex-shrink-0 flex items-center gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-ua-blue to-blue-600 rounded-xl flex items-center justify-center text-ua-yellow shadow-lg shadow-blue-900/50 group-hover:scale-105 transition-transform duration-300">
                  <Music size={22} fill="currentColor" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-xl tracking-tight text-white leading-none">
                    Українські<span className="text-ua-blue">Пісні</span>
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Music 2025</span>
                </div>
              </NavLink>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-semibold transition-all duration-300 relative py-1 ${
                      isActive 
                      ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-ua-blue after:rounded-full' 
                      : 'text-slate-400 hover:text-white hover:scale-105'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a 
                href={OFFICIAL_CHANNELS[0].url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all duration-300 shadow-lg shadow-red-900/30 hover:shadow-red-900/50 transform hover:-translate-y-0.5"
              >
                <Youtube size={18} />
                Підписатись
              </a>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-ua-dark border-b border-white/10 animate-fade-in-up">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive ? 'bg-ua-blue/20 text-ua-blue' : 'text-slate-300 hover:bg-white/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer (SEO Heavy) */}
      <footer className="bg-[#0b1120] border-t border-white/5 pt-16 pb-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* About */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-1 h-6 bg-ua-yellow rounded-full"></span>
                Про проект
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Офіційна платформа сучасної української музики. 
                {SEO_PHRASES.main} Підтримуй українське, слухай якісне.
              </p>
            </div>

            {/* Channels */}
            <div className="space-y-4">
               <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-1 h-6 bg-ua-blue rounded-full"></span>
                Офіційні Канали
              </h3>
              <ul className="space-y-3">
                {OFFICIAL_CHANNELS.map((channel, idx) => (
                  <li key={idx}>
                    <a 
                      href={channel.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white flex items-center gap-3 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-red-600 transition-colors">
                        <Youtube size={14} className="text-red-500 group-hover:text-white" />
                      </div>
                      {channel.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Keywords Block */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-1 h-6 bg-ua-yellow rounded-full"></span>
                Популярні теги
              </h3>
              <div className="flex flex-wrap gap-2">
                {['сучасна музика', 'українські пісні 2025', 'хіти в машину', 'весільні пісні', 'топ чарти', 'український YouTube'].map((tag, i) => (
                    <span key={i} className="text-xs font-medium bg-white/5 border border-white/5 px-3 py-1.5 rounded-md text-slate-400 hover:text-white hover:border-ua-blue transition-colors cursor-default">
                        #{tag}
                    </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Українські Пісні. Створено для підтримки культури.
            </p>
            <p className="text-slate-600 text-xs uppercase tracking-widest font-bold">
                Слава Україні! 🇺🇦
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;