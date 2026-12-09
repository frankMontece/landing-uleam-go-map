import { Compass, Download, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  readonly isDownloading: boolean;
  readonly onDownload: () => void;
}

interface NavItem {
  readonly label: string;
  readonly href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Público', href: '#publico' },
  { label: 'Capacidades', href: '#capacidades' },
  { label: 'Métricas', href: '#metricas' },
  { label: 'Descargar', href: '#descargar' },
];

export function Navbar({ isDownloading, onDownload }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCloseMenu = () => setMobileMenuOpen(false);

  const handleQuickDownload = () => {
    handleCloseMenu();
    onDownload();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-slate-ink transition-opacity hover:opacity-85"
          aria-label="ULEAM Go Map — Inicio"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-ink text-emerald-bright shadow-xs">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight text-slate-ink">
              ULEAM Go Map
            </span>
            <span className="mt-0.5 font-mono text-[11px] text-slate-muted">
              Campus Matriz Manta
            </span>
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-body transition-colors hover:bg-canvas-subtle hover:text-slate-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="rounded-full border border-emerald-tint bg-emerald-soft px-2.5 py-1 font-mono text-xs font-medium text-emerald-deep">
            v1.0.0 · Offline
          </span>
          <button
            type="button"
            onClick={onDownload}
            disabled={isDownloading}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-slate-ink px-4 text-sm font-medium text-canvas transition-colors hover:bg-slate-surface disabled:cursor-wait disabled:opacity-70"
          >
            <Download className="h-4 w-4 text-emerald-bright" aria-hidden="true" />
            <span>{isDownloading ? 'Preparando...' : 'Descargar APK'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-canvas text-slate-ink transition-colors hover:bg-canvas-subtle md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-hairline bg-canvas px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleCloseMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-body transition-colors hover:bg-canvas-subtle hover:text-slate-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-hairline pt-3">
            <button
              type="button"
              onClick={handleQuickDownload}
              disabled={isDownloading}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-brand px-4 text-sm font-medium text-canvas transition-colors hover:bg-emerald-deep disabled:cursor-wait disabled:opacity-70"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{isDownloading ? 'Preparando descarga...' : 'Descargar APK (v1.0.0)'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
