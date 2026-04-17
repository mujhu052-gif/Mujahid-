import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { auth } from '../lib/firebase';
import { Menu, X, LogIn, LogOut, User, Settings, LayoutDashboard, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile, isAdmin } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'AI Tools', path: '/ai-tools' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center font-bold text-black transition-transform group-hover:scale-110">
                WHS
              </div>
              <span className="text-xl font-bold tracking-tight hidden sm:block">
                WHS <span className="text-yellow-500">DIGITAL</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-yellow-500",
                    location.pathname === link.path ? "text-yellow-500" : "text-gray-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  {isAdmin && (
                    <Link to="/admin" className="text-gray-400 hover:text-yellow-500 transition-colors">
                      <Settings className="w-5 h-5" />
                    </Link>
                  )}
                  <Link to="/dashboard" className="text-gray-400 hover:text-yellow-500 transition-colors">
                    <LayoutDashboard className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95"
                >
                  Get Started
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-gray-400 hover:text-white"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-[#0d0d0d] border-b border-white/5"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-yellow-500 hover:bg-white/5 rounded-lg"
                  >
                    {link.name}
                  </Link>
                ))}
                {!user && (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center bg-yellow-500 text-black py-4 rounded-lg font-bold mt-4"
                  >
                    Get Started
                  </Link>
                )}
                {user && (
                  <div className="pt-4 border-t border-white/10 flex justify-around">
                    <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="text-gray-400">
                      <LayoutDashboard />
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-gray-400">
                        <Settings />
                      </Link>
                    )}
                    <button onClick={handleLogout} className="text-red-500">
                      <LogOut />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center font-bold text-black text-sm">
                  WHS
                </div>
                <span className="text-lg font-bold tracking-tight">WHS SOCIAL MEDIA</span>
              </div>
              <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                Empowering creators and businesses worldwide with expert social media monetization, 
                management, and AI-powered tools. Based in Dubai, serving the globe.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-gray-300">Quick Links</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                {navLinks.slice(0, 4).map(link => (
                  <li key={link.path}><Link to={link.path} className="hover:text-yellow-500 transition-colors">{link.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-gray-300">Contact</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>Dubai, United Arab Emirates</li>
                <li>support@whsdigital.com</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 space-y-4 md:space-y-0 text-center">
            <p>© 2025 WHS Social Media Management & Software. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-yellow-500">TikTok</a>
              <a href="#" className="hover:text-yellow-500">Instagram</a>
              <a href="#" className="hover:text-yellow-500">YouTube</a>
              <a href="#" className="hover:text-yellow-500">Facebook</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
