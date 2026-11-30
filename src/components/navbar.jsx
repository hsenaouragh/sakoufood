import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import SakouFood from '../assets/sakou-logo.png';

const navItems = [
  { label: 'HOME', path: '/Home' },
  { label: 'OUR PRODUCTS', path: '/Products' },
  { label: 'WHO WE ARE', path: '/WhoWeAre' },
  { label: 'GROWTH STATISTICS', path: '/GrowthStatistics' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d2137]/95 shadow-md shadow-black/10 backdrop-blur-md transition-all duration-300">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[80px] max-w-[1240px] items-center justify-between px-6 md:grid md:grid-cols-[1fr_96px_1fr] md:gap-12 md:px-10"
      >
        {/* Left navigation */}
        <div className="hidden items-center justify-end gap-10 md:flex">
          {navItems.slice(0, 2).map((item) => (
            <NavButton key={item.path} {...item} />
          ))}
        </div>

        {/* Logo with gentle glow */}
        <div className="flex items-center justify-center">
          <NavLink
            to="/Home"
            onClick={closeMenu}
            aria-label="Go to home"
            className="group relative flex shrink-0 items-center justify-center rounded-full p-1 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00bfa5]"
          >
            <div className="absolute inset-0 rounded-full bg-[#00bfa5]/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <img
              src={SakouFood}
              alt="SakouFood Logo"
              width="70"
              height="70"
              className="relative block h-[65px] w-16 object-contain"
            />
          </NavLink>
        </div>

        {/* Right navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navItems.slice(2).map((item) => (
            <NavButton key={item.path} {...item} />
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 text-white transition-all hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00bfa5] md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            className={`h-0.5 w-6 bg-current transition-transform duration-300 ${
              menuOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-current transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-current transition-transform duration-300 ${
              menuOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/10 bg-[#0d2137]/98 transition-[max-height,opacity] duration-300 md:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navItems.map((item) => (
            <NavButton
              key={item.path}
              {...item}
              mobile
              onNavigate={closeMenu}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

function NavButton({ label, path, mobile = false, onNavigate }) {
  return (
    <NavLink
      to={path}
      onClick={onNavigate}
      className={({ isActive }) =>
        `group relative whitespace-nowrap font-cairo-bold text-sm tracking-wide font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00bfa5] ${
          mobile ? 'w-full rounded-lg px-4 py-3 text-left hover:bg-white/5' : 'py-2'
        } ${isActive ? 'text-[#00bfa5]' : 'text-white/90 hover:text-[#1fc7b5]'}`
      }
    >
      {({ isActive }) => (
        <>
          <span>{label}</span>
          {!mobile && (
            <span
              className={`absolute bottom-0 left-0 h-0.5 bg-[#00bfa5] transition-all duration-300 ${
                isActive ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          )}
        </>
      )}
    </NavLink>
  );
}
