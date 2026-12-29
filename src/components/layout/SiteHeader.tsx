import { useEffect, useState } from 'react';
import { Languages, Menu, Sparkles, X } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';
import { ProductLogo } from '@/components/ui/ProductLogo';

const NAV_ITEMS = [
  { to: '/', key: 'home', end: true },
  { to: '/applications', key: 'applications', end: false },
  { to: '/about', key: 'about', end: false },
  { to: '/achievements', key: 'achievements', end: false },
  { to: '/contact', key: 'contact', end: false },
] as const;

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { toggleLang, dict } = useLanguage();
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={dict.nav.switchLanguage}
      className={`btn btn-secondary btn-sm gap-2 ${className}`}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      <span>{dict.nav.toggleLabel}</span>
    </button>
  );
}

export function SiteHeader() {
  const { dict } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-white/10 bg-navy-950/85 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={closeMenu}>
          <ProductLogo name={dict.brand.name} icon={Sparkles} accent="teal" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-wide text-white">{dict.brand.name}</span>
            <span className="block truncate text-xs text-slate-400">{dict.brand.subtitle}</span>
          </span>
        </Link>


        <nav aria-label={dict.nav.mainMenu} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative rounded-full px-4 py-2 text-sm font-medium transition duration-300 hover:text-white ${
                      isActive ? 'text-white' : 'text-slate-400'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {dict.nav[item.key]}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-4 -bottom-0.5 h-px bg-mint-300 transition-transform duration-300 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-100 transition hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-all duration-500 ease-out lg:hidden ${
          menuOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label={dict.nav.mainMenu} className="mx-4 mb-4 rounded-2xl border border-white/10 bg-navy-900/95 p-2 sm:mx-6">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium transition hover:bg-white/5 ${
                      isActive ? 'bg-white/5 text-mint-300' : 'text-slate-200'
                    }`
                  }
                >
                  {dict.nav[item.key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
