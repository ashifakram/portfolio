import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from 'react-icons/fa6';
import {
  HiOutlineBars3BottomRight,
  HiOutlineXMark,
  HiOutlineCommandLine,
  HiOutlineArrowDownTray,
  HiOutlineArrowUpRight,
} from 'react-icons/hi2';
import BrandLogo from '../Common/BrandLogo';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        setScrollProgress((winScroll / height) * 100);
      }

      // Dynamic active section detection
      const sections = navItems.map((item) => item.href.substring(1));
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div id="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* TopNavBar */}
      <nav aria-label="Main Navigation" className="fixed top-0 w-full z-50 bg-[#09090b]/80 backdrop-blur-md border-b border-white/10 shadow-sm transition-all duration-300">
        <div className="flex justify-between items-center max-w-[1200px] mx-auto px-4 sm:px-6 h-20">
          <a href="#home" className="flex items-center gap-2.5 sm:gap-3 group font-['Hanken_Grotesk'] text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tighter">
            <BrandLogo className="w-7 h-7 sm:w-8 sm:h-8 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
            <span className="google-text-motion">ASHIF.DEV</span>
          </a>

          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isCurrent = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`font-['Inter'] text-sm transition-colors duration-300 py-1 ${
                    isCurrent
                      ? 'text-[#fef08a] font-bold border-b-2 border-[#f59e0b] drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]'
                      : 'text-gray-400 hover:text-[#fef08a]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="hidden sm:flex gap-2">
              <a
                href="https://github.com/ashifakram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ashif Akram GitHub Profile"
                className="icon-glow-btn w-9 h-9 rounded-full glass-card border border-white/10 text-gray-300 hover:text-[#e9ddff] flex items-center justify-center"
              >
                <FaGithub className="text-lg" />
              </a>
              <a
                href="#skills"
                aria-label="View Technical Skills section"
                className="icon-glow-btn w-9 h-9 rounded-full glass-card border border-white/10 text-gray-300 hover:text-[#e9ddff] flex items-center justify-center"
              >
                <HiOutlineCommandLine className="text-lg" aria-hidden="true" />
              </a>
            </div>

            <a
              href="./Ashif_Akram_Resume.pdf"
              download="Ashif_Akram_Resume.pdf"
              aria-label="Download Resume PDF"
              className="btn-modern-primary px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-['Inter'] font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5"
            >
              <span>Resume</span>
              <HiOutlineArrowDownTray className="text-sm sm:text-base" aria-hidden="true" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-full glass-card border border-white/10 text-gray-200 hover:text-[#fde68a] flex items-center justify-center transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <HiOutlineXMark className="text-xl" aria-hidden="true" />
              ) : (
                <HiOutlineBars3BottomRight className="text-xl" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Glass Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="md:hidden overflow-hidden bg-[#09090b]/95 backdrop-blur-xl border-t border-white/10"
            >
              <div className="px-6 py-5 flex flex-col gap-2">
                {navItems.map((item) => {
                  const isCurrent = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={handleMobileNavClick}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`px-4 py-3 rounded-xl font-['Inter'] text-sm font-medium flex items-center justify-between transition-all ${
                        isCurrent
                          ? 'bg-amber-500/15 text-[#fde68a] border border-amber-500/30'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <HiOutlineArrowUpRight className="text-base opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}

                <div className="flex items-center gap-3 pt-3 mt-2 border-t border-white/10">
                  <a
                    href="https://github.com/ashifakram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl glass-card border border-white/10 text-gray-200 text-xs font-['Geist_Mono'] flex items-center justify-center gap-2"
                  >
                    <FaGithub className="text-base" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="#skills"
                    onClick={handleMobileNavClick}
                    className="flex-1 py-2.5 px-4 rounded-xl glass-card border border-white/10 text-gray-200 text-xs font-['Geist_Mono'] flex items-center justify-center gap-2"
                  >
                    <HiOutlineCommandLine className="text-base" />
                    <span>Tech Stack</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
