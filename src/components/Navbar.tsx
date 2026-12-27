import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS, PORTFOLIO_ASSETS, PORTFOLIO_LINKS } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 overflow-x-clip border-b border-white/[0.08] bg-[#090A0F]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Brand lockup (single-line, no secondary subtitle/pills) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#050608]">
            <ResilientImage
              src={PORTFOLIO_ASSETS.logo}
              alt="KGT Universal logo"
              fallbackTitle="KGT"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            KGT Universal
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00A8FF] ${
                  isActive ? 'text-white' : 'text-[#9CA3B8] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#00A8FF] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Action Buttons + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href={PORTFOLIO_LINKS.paidGames}
            target="_blank"
            rel="noopener noreferrer"
            title="Paid Games in Browser — Play paid games for free in your browser"
            aria-label="Paid Games in Browser — Play paid games for free in your browser"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#F5C451]/35 bg-[#F5C451]/[0.06] px-3.5 py-2 text-sm font-semibold text-[#F4E3B0] transition-all duration-150 hover:border-[#F5C451]/70 hover:bg-[#F5C451]/[0.12] hover:text-[#F5C451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451] sm:inline-flex"
          >
            <span>Paid Games</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO_LINKS.gamingHub}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#00A8FF] px-4 py-2 text-sm font-semibold text-[#05070B] shadow-[0_0_24px_rgba(0,168,255,0.35)] transition-all duration-150 hover:bg-[#33BAFF] hover:shadow-[0_0_32px_rgba(0,168,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF] sm:inline-flex"
          >
            <span>Play Games</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-white/[0.08] bg-[#0B0D14]/98 px-4 py-4 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.06] text-[#00A8FF]'
                        : 'text-[#D2D8E6] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <a
                href={PORTFOLIO_LINKS.paidGames}
                target="_blank"
                rel="noopener noreferrer"
                title="Paid Games in Browser — Play paid games for free in your browser"
                aria-label="Paid Games in Browser — Play paid games for free in your browser"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#F5C451]/35 bg-[#F5C451]/[0.06] px-4 py-2.5 text-sm font-semibold text-[#F4E3B0] transition-colors hover:border-[#F5C451]/70 hover:bg-[#F5C451]/[0.12] hover:text-[#F5C451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451]"
              >
                <span>Paid Games</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={PORTFOLIO_LINKS.gamingHub}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#00A8FF] px-4 py-2.5 text-sm font-semibold text-[#05070B] shadow-[0_0_24px_rgba(0,168,255,0.3)] transition-colors hover:bg-[#33BAFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
              >
                <span>Play Games</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
