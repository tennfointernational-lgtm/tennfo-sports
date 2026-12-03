import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, NAV_LINKS, UI_COPY } from '../data/content';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onLanguageChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 md:h-20">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="font-display shrink-0 text-2xl font-bold tracking-[0.12em] text-[#0b1d35] whitespace-nowrap transition-colors duration-150 hover:text-[#132d4d]"
        >
          TENNFO SPORTS
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="group relative py-1 text-sm font-semibold text-[#33465c] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0b1d35]"
            >
              {link.label[lang]}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#d7b56d] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center justify-center rounded-md bg-[#0b1d35] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#132d4d] md:inline-flex"
          >
            {UI_COPY.header.cta[lang]}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen
                ? UI_COPY.header.closeMenu[lang]
                : UI_COPY.header.openMenu[lang]
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#e2e8f0] text-[#0b1d35] transition-colors duration-150 hover:bg-[#f5f7fa] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#e2e8f0] bg-white px-5 py-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-md px-3 py-3 text-base font-semibold text-[#182638] transition-colors duration-150 hover:bg-[#f5f7fa] hover:text-[#0b1d35]"
              >
                {link.label[lang]}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#e2e8f0] pt-4">
            <div
              role="group"
              aria-label="Language selection"
              className="inline-flex rounded-md border border-[#e2e8f0] bg-[#f5f7fa] p-1"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={lang === 'en'}
                className={`rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                  lang === 'en'
                    ? 'bg-[#0b1d35] text-white'
                    : 'text-[#526275] hover:text-[#0b1d35]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ta')}
                aria-pressed={lang === 'ta'}
                className={`rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                  lang === 'ta'
                    ? 'bg-[#0b1d35] text-white'
                    : 'text-[#526275] hover:text-[#0b1d35]'
                }`}
              >
                தமிழ்
              </button>
            </div>

            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center rounded-md bg-[#0b1d35] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#132d4d]"
            >
              {UI_COPY.header.cta[lang]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
