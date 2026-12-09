import { Compass, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { APP_VERSION } from '../constants/appData';

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Información', href: '#informacion' },
  { label: 'Ventajas', href: '#ventajas' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'Métricas', href: '#metricas' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#262D34]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 text-ink-light transition-opacity hover:opacity-90"
          aria-label="ULEAM Go Map — Inicio"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-panel text-ink-light">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink-light">
            ULEAM Go Map
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-xs font-medium text-ink-secondary md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-ink-light"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/15 bg-slate-mid/80 px-3 py-1 font-mono text-xs font-medium text-ink-light">
            {APP_VERSION}
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-slate-mid text-ink-light transition-colors hover:bg-slate-panel md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navegación móvil"
          className="border-t border-white/10 bg-[#262D34] px-5 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-slate-mid hover:text-ink-light"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
