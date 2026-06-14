import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import { isSectionHidden } from './Section';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'About',        id: 'about'        },
    { name: 'Workflow',     id: 'workflow'     },
    { name: 'Impact',       id: 'impact'       },
    { name: 'Experience',   id: 'experience'   },
    { name: 'Writing',      id: 'writing'      },
    { name: 'Architecture', id: 'architecture' },
    { name: 'Projects',     id: 'projects'     },
  ].filter((link) => link.id === 'about' || !isSectionHidden(link.id));

  return (
    <nav
      className={`fixed w-full z-[100] transition-all duration-500 ${
        isScrolled
          ? 'bg-white/85 dark:bg-darkbg/85 backdrop-blur-xl shadow-lg shadow-primary/5 border-b border-primary/10 dark:border-white/10 py-3'
          : 'bg-transparent border-b border-transparent py-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#about"
          onClick={(e) => handleNavClick(e, 'about')}
          className="group relative z-50"
        >
          <div className="font-serif text-4xl font-black tracking-tighter text-primary dark:text-white group-hover:text-secondary transition-colors duration-300">
            AR<span className="text-secondary group-hover:text-primary dark:group-hover:text-white">.</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          <div className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-sm font-semibold text-primary dark:text-gray-300 hover:text-secondary dark:hover:text-secondary transition-colors tracking-wide relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-secondary after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <a
              href={SOCIAL_LINKS.email}
              className="px-8 py-3 bg-primary dark:bg-white text-white dark:text-primary text-sm font-bold rounded-full hover:bg-secondary dark:hover:bg-secondary hover:text-white dark:hover:text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-secondary/20"
            >
              Let's Talk
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden z-50">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <button
            className="text-primary dark:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white dark:bg-primary z-40 flex flex-col justify-center items-center gap-8 transition-transform duration-500 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={`#${link.id}`}
            onClick={(e) => handleNavClick(e, link.id)}
            className="font-serif text-4xl font-bold text-primary dark:text-white hover:text-secondary transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a
          href={SOCIAL_LINKS.email}
          className="mt-8 px-10 py-4 bg-secondary text-white text-lg font-bold rounded-full shadow-xl"
        >
          Get in Touch
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
