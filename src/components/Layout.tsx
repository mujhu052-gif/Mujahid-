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
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans selection:bg-yellow-500 selection:text-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center font-black text-black transition-all group-hover:scale-110 group-hover:rotate-6 rotate-3 shadow-lg shadow-yellow-500/20 relative z-10">
                  W
                </div>
                <div className="absolute inset-0 bg-yellow-500/30 blur-xl rounded-full scale-0 group-hover:scale-100 transition-transform" />
              </div>
              <span className="text-2xl font-black tracking-tighter hidden sm:block uppercase italic font-display">
                WHS <span className="text-yellow-500">DIGITAL</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] transition-all rounded-full hover:bg-white/5",
                    location.pathname === link.path ? "text-yellow-500" : "text-gray-400 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-6">
              {user ? (
                <div className="flex items-center space-x-4 bg-white/5 p-1 rounded-full pl-4 border border-white/5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{profile?.fullName}</span>
                  <Link to="/dashboard" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all">
                    <LayoutDashboard className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-500 transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-3.5 rounded-full font-black uppercase text-xs tracking-tighter transition-all hover:scale-105 active:scale-95 shadow-lg shadow-yellow-500/10"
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
