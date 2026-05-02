import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, logoutUser } from '../firebase/auth';
import { Menu, X, User as UserIcon, LogOut, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const Header = ({ user, setUser }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen((v) => !v);

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
    navigate('/');
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) setUser({ name: u.displayName, email: u.email });
    });
    return () => unsub();
  }, [setUser]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Bookings', path: '/booking' },
    { name: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled ? "bg-white/70 backdrop-blur-md border-b border-white/20 shadow-sm py-2" : "bg-transparent py-4"
        )}
      >
        <div className="w-full mx-auto flex items-center justify-between px-6 lg:px-12">
          <Link to="/" className="flex items-center gap-2 group">
             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <img src="/logo.png" alt="Gasify Logo" className="h-12 w-auto object-contain drop-shadow-md" />
             </motion.div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 border border-slate-200/60 bg-white/40 backdrop-blur-md rounded-full px-4 py-2 shadow-sm">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} className={cn("px-4 py-2 rounded-full text-sm font-medium transition-all duration-300", location.pathname === item.path ? "bg-primary text-white shadow-md" : "text-slate-600 hover:text-primary hover:bg-primary/10")}>
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-4 bg-white/50 border border-slate-200/60 rounded-full pl-4 pr-2 py-1.5 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="bg-primary/10 p-1.5 rounded-full text-primary">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 truncate max-w-[100px]">{user.name || 'User'}</span>
                </div>
                <button onClick={handleLogout} className="bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-500 p-2 rounded-full transition-all duration-300" title="Logout">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="px-5 py-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="px-5 py-2 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button onClick={toggleMenu} className="md:hidden p-2 rounded-xl bg-white/50 border border-slate-200 text-slate-700 hover:bg-primary/10 hover:text-primary transition-all">
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={toggleMenu}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                      location.pathname === item.path ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50 hover:text-primary"
                    )}
                  >
                    {item.name}
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </Link>
                ))}

                <div className="h-px bg-slate-100 my-2" />

                {user ? (
                   <div className="flex flex-col gap-3 pt-2">
                     <div className="flex items-center gap-3 px-4">
                        <div className="bg-primary/10 p-2 rounded-full text-primary">
                          <UserIcon className="w-5 h-5" />
                        </div>
                        <div>
                           <p className="text-sm font-semibold text-slate-800">{user.name || 'User'}</p>
                           <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                     </div>
                     <button onClick={() => { handleLogout(); toggleMenu(); }} className="mt-2 flex items-center justify-center gap-2 w-full px-4 py-3 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-all">
                        <LogOut className="w-4 h-4" />
                        Logout
                     </button>
                   </div>
                ) : (
                  <div className="flex flex-col gap-3 pt-2">
                    <Link to="/login" onClick={toggleMenu} className="flex items-center justify-center w-full px-4 py-3 rounded-xl text-sm font-semibold border-2 border-slate-100 text-slate-700 hover:border-primary hover:text-primary transition-all">
                      Sign In
                    </Link>
                    <Link to="/register" onClick={toggleMenu} className="flex items-center justify-center w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all">
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
