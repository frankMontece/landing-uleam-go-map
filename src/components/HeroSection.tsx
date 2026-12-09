import {
  Accessibility,
  ArrowRight,
  Compass,
  Download,
  MapPin,
  Navigation,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  readonly downloadCount: number;
  readonly isLoadingCount: boolean;
  readonly isDownloading: boolean;
  readonly onDownload: () => void;
}

type RoutePresetId = 'academic' | 'accessible' | 'safezone';

interface RoutePreset {
  readonly id: RoutePresetId;
  readonly tabLabel: string;
  readonly algorithm: string;
  readonly origin: string;
  readonly destination: string;
  readonly duration: string;
  readonly distance: string;
  readonly nextInstruction: string;
  readonly pathPoints: string;
  readonly startCoords: { readonly x: number; readonly y: number };
  readonly endCoords: { readonly x: number; readonly y: number };
  readonly isEmergency?: boolean;
  readonly avoidsStairs?: boolean;
}

const ROUTE_PRESETS: readonly RoutePreset[] = [
  {
    id: 'academic',
    tabLabel: 'Ruta A*',
    algorithm: 'Algoritmo A* · Óptima',
    origin: 'Puerta P1 (Av. Circunvalación)',
    destination: 'Facultad Ciencias de la Vida',
    duration: '4 min',
    distance: '310 m',
    nextInstruction: 'Continúa 85 m por sendero central y gira a la derecha hacia Bloque B.',
    pathPoints: '48,184 112,184 112,126 198,126 198,64 268,64',
    startCoords: { x: 48, y: 184 },
    endCoords: { x: 268, y: 64 },
  },
  {
    id: 'accessible',
    tabLabel: 'Sin escaleras',
    algorithm: 'A* Accesible · Rampas',
    origin: 'Puerta P2 (Ingreso Peatonal)',
    destination: 'Paraninfo Alfonso Aguilar',
    duration: '5 min',
    distance: '380 m',
    nextInstruction: 'Toma la rampa lateral sur (0 escalones) y avanza 110 m hacia el Paraninfo.',
    pathPoints: '56,64 112,64 112,158 232,158 274,122',
    startCoords: { x: 56, y: 64 },
    endCoords: { x: 274, y: 122 },
    avoidsStairs: true,
  },
  {
    id: 'safezone',
    tabLabel: 'Zona Segura',
    algorithm: 'Dijkstra · Evacuación',
    origin: 'Biblioteca Central',
    destination: 'Zona Segura #1 (Explanada)',
    duration: '2 min',
    distance: '145 m',
    nextInstruction: 'Dirígete al punto de encuentro despejado al este en 145 m.',
    pathPoints: '148,104 198,104 198,170 256,170',
    startCoords: { x: 148, y: 104 },
    endCoords: { x: 256, y: 170 },
    isEmergency: true,
  },
];

export function HeroSection({
  downloadCount,
  isLoadingCount,
  isDownloading,
  onDownload,
}: HeroSectionProps) {
  const [selectedRouteId, setSelectedRouteId] = useState<RoutePresetId>('academic');
  const activeRoute =
    ROUTE_PRESETS.find((route) => route.id === selectedRouteId) ?? ROUTE_PRESETS[0];

  const formattedCount = new Intl.NumberFormat('es-EC').format(downloadCount);

  return (
    <section
      id="inicio"
      className="hero-mesh relative overflow-hidden border-b border-hairline"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Column: Value Proposition & Primary Actions */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-hairline bg-canvas px-3 py-1.5 shadow-xs">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-deep">
              <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
              100% OFFLINE
            </span>
            <span className="text-hairline-strong" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-xs text-slate-muted">
              Campus Matriz Manta · v1.0.0
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-slate-ink sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
          >
            Navega el campus ULEAM sin conexión a internet.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-body sm:text-lg">
            Sistema oficial de orientación y navegación peatonal para la{' '}
            <strong className="font-medium text-slate-ink">
              Universidad Laica Eloy Alfaro de Manabí
            </strong>
            . Calcula rutas óptimas en Android con cartografía local en SQLite, filtro sin
            escaleras y acceso inmediato a zonas seguras.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onDownload}
              disabled={isDownloading}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-slate-ink px-6 text-base font-medium text-canvas shadow-sm transition-colors hover:bg-emerald-deep disabled:cursor-wait disabled:opacity-75"
            >
              <Download className="h-4 w-4 text-emerald-bright" aria-hidden="true" />
              <span>{isDownloading ? 'Iniciando descarga...' : 'Descargar APK (v1.0.0)'}</span>
            </button>

            <a
              href="#descargar"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-hairline-strong bg-canvas px-6 text-base font-medium text-slate-ink transition-colors hover:border-slate-ink hover:bg-canvas-subtle"
            >
              <span>Guía y SHA-256</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Live Download Telemetry Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hairline pt-6">
            <div className="flex items-center gap-2.5" aria-live="polite">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-bright opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-brand" />
              </span>
              <span className="font-mono text-sm font-medium tabular-nums text-slate-ink">
                {isLoadingCount ? '---' : formattedCount}
              </span>
              <span className="text-sm text-slate-muted">descargas registradas</span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-slate-muted">
              <span>Android 8.0+</span>
              <span aria-hidden="true">·</span>
              <span>Sin anuncios</span>
              <span aria-hidden="true">·</span>
              <span>Diciembre 2026</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Campus Navigation Mockup */}
        <div className="lg:col-span-6">
          <div
            className="mx-auto max-w-lg rounded-2xl border border-hairline bg-canvas p-4 sm:p-5"
            style={{ boxShadow: 'var(--shadow-card-float)' }}
          >
            {/* Mockup Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-ink text-emerald-bright">
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-ink">
                    Simulador de Ruta Peatonal
                  </p>
                  <p className="font-mono text-[11px] text-slate-muted">
                    {activeRoute.algorithm}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-deep">
                <Compass className="h-3 w-3" aria-hidden="true" />
                Room SQLite
              </span>
            </div>

            {/* Interactive Route Preset Switcher */}
            <div
              role="tablist"
              aria-label="Rutas de ejemplo en el campus ULEAM"
              className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-xl bg-canvas-subtle p-1"
            >
              {ROUTE_PRESETS.map((preset) => {
                const isSelected = preset.id === activeRoute.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedRouteId(preset.id)}
                    className={`cursor-pointer rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-canvas text-slate-ink shadow-xs'
                        : 'text-slate-muted hover:text-slate-ink'
                    }`}
                  >
                    {preset.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Schematic Campus Graph Canvas */}
            <div className="campus-grid-bg relative mt-3.5 overflow-hidden rounded-xl border border-hairline bg-slate-ink p-3">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>MATRIZ MANTA · 135 NODOS</span>
                <span className="text-emerald-bright">GPS SUAVIZADO ACTIVO</span>
              </div>

              <svg
                viewBox="0 0 320 216"
                role="img"
                aria-label={`Mapa esquemático de ruta desde ${activeRoute.origin} hasta ${activeRoute.destination}`}
                className="h-48 w-full sm:h-52"
              >
                {/* Campus Building Footprints */}
                <rect x="24" y="24" width="66" height="28" rx="4" fill="#1e293b" stroke="#334155" />
                <rect x="128" y="20" width="54" height="34" rx="4" fill="#1e293b" stroke="#334155" />
                <rect x="218" y="24" width="76" height="32" rx="4" fill="#1e293b" stroke="#334155" />
                <rect x="130" y="84" width="52" height="36" rx="4" fill="#1e293b" stroke="#334155" />
                <rect x="228" y="96" width="68" height="38" rx="4" fill="#1e293b" stroke="#334155" />
                <rect x="24" y="128" width="68" height="34" rx="4" fill="#1e293b" stroke="#334155" />

                {/* Base Pedestrian Network Edges */}
                <g stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round">
                  <polyline points="48,184 112,184 198,184 256,170" />
                  <polyline points="56,64 112,64 198,64 268,64" />
                  <polyline points="112,64 112,184" />
                  <polyline points="198,64 198,170" />
                  <polyline points="112,126 198,126 274,122" />
                  <polyline points="112,158 232,158 274,122" />
                </g>

                {/* Active Calculated Path */}
                <polyline
                  points={activeRoute.pathPoints}
                  fill="none"
                  stroke={activeRoute.isEmergency ? '#34d399' : '#10b981'}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Campus Gates P1 & P2 */}
                <g fontFamily="var(--font-mono)" fontSize="9" fill="#94a3b8">
                  <text x="26" y="202">P1</text>
                  <text x="34" y="68">P2</text>
                  <text x="240" y="196" fill="#6ee7b7">ZS-1</text>
                </g>

                {/* Origin Node */}
                <circle
                  cx={activeRoute.startCoords.x}
                  cy={activeRoute.startCoords.y}
                  r="6"
                  fill="#ffffff"
                  stroke="#059669"
                  strokeWidth="3"
                />

                {/* Destination Node */}
                <circle
                  cx={activeRoute.endCoords.x}
                  cy={activeRoute.endCoords.y}
                  r="11"
                  fill="rgba(16, 185, 129, 0.25)"
                />
                <circle
                  cx={activeRoute.endCoords.x}
                  cy={activeRoute.endCoords.y}
                  r="5.5"
                  fill="#10b981"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Route Details Footer */}
            <div className="mt-3.5 rounded-xl border border-hairline bg-canvas-soft p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="flex items-center gap-1.5 text-xs text-slate-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-muted" aria-hidden="true" />
                    <span className="truncate">{activeRoute.origin}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-ink">
                    {activeRoute.isEmergency ? (
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-emerald-brand"
                        aria-hidden="true"
                      />
                    ) : activeRoute.avoidsStairs ? (
                      <Accessibility
                        className="h-4 w-4 shrink-0 text-emerald-brand"
                        aria-hidden="true"
                      />
                    ) : (
                      <Navigation
                        className="h-4 w-4 shrink-0 text-emerald-brand"
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate">{activeRoute.destination}</span>
                  </p>
                </div>

                <div className="shrink-0 text-right font-mono">
                  <p className="text-sm font-semibold tabular-nums text-emerald-deep">
                    {activeRoute.duration}
                  </p>
                  <p className="text-xs tabular-nums text-slate-muted">{activeRoute.distance}</p>
                </div>
              </div>

              <p className="mt-2.5 border-t border-hairline pt-2.5 text-xs leading-5 text-slate-body">
                {activeRoute.nextInstruction}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
