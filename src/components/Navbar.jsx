import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { FaRobot, FaShoppingCart, FaUser, FaBars, FaTimes, FaGlobe } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/shop', label: t('nav.products') },
    { to: '/contact', label: t('nav.contact') },
    ...(user ? [{ to: '/dashboard', label: t('nav.dashboard') }] : []),
    ...(user?.role === 'admin' ? [{ to: '/admin', label: t('nav.admin') }] : []),
  ];

  return (
    <motion.nav
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      // خلفية داكنة مستقبلية عميقة (Deep Cyber Black)
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-[#05070F]/95 backdrop-blur-md border-[#06B6D4]/20 shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
          : 'bg-[#05070F]/40 border-white/5'
      }`}
    >
      <div className="container mx-auto px-6 py-3.5">
        <div className="flex justify-between items-center">
          {/* Logo & Neon Aura */}
          <Link to="/" className="flex items-center gap-2 group font-mono">
            <div className="relative">
              <div className="absolute inset-0 bg-[#06B6D4] rounded-full blur-md opacity-40 group-hover:opacity-100 transition duration-500" />
              <FaRobot className="text-2xl text-[#06B6D4] relative" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white uppercase">
              Robot<span className="text-[#06B6D4]">Wear</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 font-mono text-xs tracking-wider">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-2 transition-all duration-200 uppercase ${
                  location.pathname === link.to ? 'text-[#06B6D4] font-bold' : 'text-gray-400 hover:text-white'
                }`}
              >
                {location.pathname === link.to && (
                  <span className="mr-1 text-[#06B6D4] inline-block animate-pulse">&gt;</span>
                )}
                {link.label}
                {location.pathname === link.to && (
                  <motion.div
                    layoutId="cyberUnderline"
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#06B6D4] shadow-[0_0_8px_#06B6D4]"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Action Menu Buttons */}
          <div className="hidden md:flex items-center gap-4 font-mono text-xs">
            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 text-white rounded-none hover:border-[#06B6D4] transition"
              >
                <FaGlobe className="text-xs text-[#06B6D4]" />
                <span>{language === 'ar' ? 'AR' : language.toUpperCase()}</span>
              </button>
              <AnimatePresence>
                {showLangMenu && (
                  <motion.div
                    initial={{ opacity: 0, scaleY: 0.8 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0.8 }}
                    style={{ originY: 0 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className={`absolute top-full mt-2 bg-[#0A0E1A] border border-[#06B6D4]/30 rounded-none overflow-hidden min-w-[110px] ${
                      language === 'ar' ? 'left-0' : 'right-0'
                    }`}
                  >
                    {['ar', 'en', 'fr', 'zh'].map(lang => (
                      <button
                        key={lang}
                        onClick={() => { setLanguage(lang); setShowLangMenu(false); }}
                        className={`block w-full px-4 py-2 text-xs text-left text-white transition ${
                          language === lang ? 'bg-[#06B6D4]/20 font-bold text-[#06B6D4]' : 'hover:bg-white/5'
                        }`}
                      >
                        {lang === 'ar' ? 'العربية' : lang === 'en' ? 'English' : lang === 'fr' ? 'Français' : '中文'}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Shopping Cart Mini Indicator */}
            <Link to="/cart" className="relative p-2 border border-white/5 hover:border-[#06B6D4] transition">
              <FaShoppingCart className="text-md text-white" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#06B6D4] text-black font-bold text-[10px] rounded-none px-1 shadow-[0_0_8px_#06B6D4]">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {/* User Session Handler */}
            {user ? (
              <div className="flex items-center gap-3 pl-2 border-l border-white/10">
                <span className="text-gray-400 font-mono text-[11px]">[ {user.name} ]</span>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 bg-red-950/20 border border-red-900/50 hover:border-red-500 text-red-400 transition"
                >
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/login">
                  <button className="px-3 py-1.5 bg-transparent border border-white/10 hover:border-[#06B6D4] text-white transition">
                    {t('nav.login')}
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
