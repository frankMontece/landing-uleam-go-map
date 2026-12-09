import { Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';
import heroPhonesImg from '../assets/hero-phones.webp';
import {
  APP_VERSION,
  OFFICIAL_SHA256,
  copyToClipboard,
} from '../constants/appData';

interface HeroSectionProps {
  readonly downloadCount: number;
  readonly isLoadingCount: boolean;
  readonly isDownloading: boolean;
  readonly onDownload: () => void;
}

export function HeroSection({
  downloadCount,
  isLoadingCount,
  isDownloading,
  onDownload,
}: HeroSectionProps) {
  const [copiedHash, setCopiedHash] = useState(false);
  const formattedCount = new Intl.NumberFormat('es-EC').format(downloadCount);

  const handleCopySha = async () => {
    const ok = await copyToClipboard(OFFICIAL_SHA256);
    if (ok) {
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2400);
    }
  };

  return (
    <section
      id="inicio"
      className="relative scroll-mt-20 overflow-hidden bg-slate-deep pb-16 pt-12 sm:pb-24 sm:pt-16"
      aria-labelledby="hero-heading"
    >
      {/* Corte diagonal geométrico superior */}
      <div
        className="hero-diagonal-surface pointer-events-none absolute inset-0 bg-slate-hero"
        aria-hidden="true"
      />

      {/* Figuras triangulares sutiles en tonos pizarra (geometría de plantilla) */}
      <svg
        className="pointer-events-none absolute right-0 top-0 h-[440px] w-[540px] opacity-35"
        viewBox="0 0 540 440"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="150,24 275,92 225,180" fill="#262D34" />
        <polygon points="310,36 458,10 385,155" fill="#2F3740" />
        <polygon points="118,124 222,228 96,262" fill="#262D34" />
        <polygon points="365,168 518,124 475,274" fill="#262D34" />
        <polygon points="240,210 352,272 232,338" fill="#2F3740" />
        <polygon points="402,278 525,244 494,358" fill="#37414B" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Columna izquierda: Título, CTA inmediato, contador en vivo y SHA-256 */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wide text-ink-secondary">
              Campus Matriz Manta — Android 8.0+
            </p>

            <h1
              id="hero-heading"
              className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink-light sm:text-5xl"
            >
              Navegación Peatonal Offline en el Campus ULEAM
            </h1>

            <p className="mt-4 text-sm leading-6 text-ink-secondary sm:text-base">
              Sistema de orientación peatonal 100% sin internet para la Universidad Laica Eloy
              Alfaro de Manabí. Calcula rutas óptimas desde las puertas P1–P4 con cartografía
              local en SQLite.
            </p>

            {/* Acción principal + Contador en vivo */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDownload}
                disabled={isDownloading}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-emerald-accent px-6 text-sm font-semibold text-slate-footer transition-colors hover:bg-emerald-hover hover:text-white disabled:cursor-wait disabled:opacity-75"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isDownloading
                    ? 'Preparando APK...'
                    : `Descargar APK ${APP_VERSION}`}
                </span>
              </button>

              <div
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/12 bg-slate-deep/80 px-4"
                aria-live="polite"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-accent" aria-hidden="true" />
                <span className="font-mono text-sm font-semibold tabular-nums text-ink-light">
                  {isLoadingCount ? '---' : formattedCount}
                </span>
                <span className="text-xs text-ink-muted">descargas</span>
              </div>
            </div>

            {/* Acceso rápido a SHA-256 */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
              <button
                type="button"
                onClick={handleCopySha}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-ink-secondary underline-offset-4 transition-colors hover:text-ink-light hover:underline"
                aria-label="Copiar huella SHA-256 oficial del APK"
              >
                {copiedHash ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-accent" aria-hidden="true" />
                    <span className="text-emerald-accent">SHA-256 copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar SHA-256</span>
                  </>
                )}
              </button>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] text-ink-muted">
                {OFFICIAL_SHA256.slice(0, 12)}…{OFFICIAL_SHA256.slice(-8)}
              </span>
              <span className="sr-only" aria-live="polite">
                {copiedHash ? 'Huella SHA-256 copiada al portapapeles.' : ''}
              </span>
            </div>
          </div>

          {/* Columna derecha: Imagen real ocupando el 100% del ancho de su columna */}
          <div className="w-full lg:col-span-7">
            <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-deep shadow-[0_26px_60px_-20px_rgba(0,0,0,0.65)]">
              <img
                src={heroPhonesImg}
                alt="Interfaz real de navegación peatonal offline de ULEAM Go Map en dos dispositivos Android"
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full object-contain"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
                style={{
                  background:
                    'radial-gradient(ellipse 88% 88% at 50% 50%, transparent 68%, rgba(38, 45, 52, 0.45) 100%)',
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
