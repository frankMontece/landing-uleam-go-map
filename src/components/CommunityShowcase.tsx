import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import communityShowcaseImg from '../assets/community-showcase.webp';
import {
  ANDROID_INSTALL_STEPS,
  APP_VERSION,
  OFFICIAL_SHA256,
  copyToClipboard,
} from '../constants/appData';

interface CommunityShowcaseProps {
  readonly isDownloading: boolean;
  readonly onDownload: () => void;
}

export function CommunityShowcase({
  isDownloading,
  onDownload,
}: CommunityShowcaseProps) {
  const [showGuide, setShowGuide] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);

  const handleCopyHash = async () => {
    const ok = await copyToClipboard(OFFICIAL_SHA256);
    if (ok) {
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2400);
    }
  };

  return (
    <section
      id="comunidad"
      className="scroll-mt-20 border-t border-white/5 bg-slate-mid py-16 sm:py-20"
      aria-labelledby="community-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Columna izquierda: Comunidad + Doble CTA */}
          <div className="lg:col-span-5">
            <h2
              id="community-heading"
              className="text-2xl font-semibold tracking-[-0.02em] text-ink-light sm:text-3xl"
            >
              Diseñado para toda la Comunidad
            </h2>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-panel text-ink-light">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink-light">
                    Estudiantes nuevos y regulares
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-ink-secondary">
                    Ubicación inmediata de bloques académicos, laboratorios, aulas y servicios
                    universitarios sin consumir datos móviles.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-panel text-ink-light">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink-light">
                    Visitantes (Casa Abierta) y Docentes
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-ink-secondary">
                    Orientación intuitiva para aspirantes y público externo durante jornadas
                    masivas, además de consulta ágil de dependencias y zonas seguras para personal
                    docente y administrativo.
                  </p>
                </div>
              </div>
            </div>

            {/* Doble botón de acción */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownload}
                disabled={isDownloading}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-accent px-5 text-sm font-semibold text-slate-footer transition-colors hover:bg-emerald-hover hover:text-white disabled:cursor-wait disabled:opacity-75"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{isDownloading ? 'Descargando...' : `Descargar APK ${APP_VERSION}`}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowGuide((prev) => !prev)}
                aria-expanded={showGuide}
                aria-controls="sha-and-guide-panel"
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-5 text-sm font-medium text-ink-light transition-colors hover:border-white/50 hover:bg-white/5"
              >
                <span>Ver Hash SHA-256 y Guía</span>
                {showGuide ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Panel desplegable limpio: SHA-256 + Guía rápida de instalación Android */}
            {showGuide && (
              <div
                id="sha-and-guide-panel"
                className="mt-6 rounded-xl border border-white/10 bg-slate-deep p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-light">
                    <ShieldCheck className="h-4 w-4 text-emerald-accent" aria-hidden="true" />
                    SHA-256 Oficial (Uleam_Go_Map.apk)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyHash}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-slate-mid px-2.5 py-1 font-mono text-xs text-ink-light transition-colors hover:bg-slate-panel"
                  >
                    {copiedHash ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-accent" aria-hidden="true" />
                        <span className="text-emerald-accent">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <code className="mt-2.5 block break-all rounded-md bg-slate-footer px-3 py-2 font-mono text-[11px] leading-5 text-ink-secondary select-all">
                  {OFFICIAL_SHA256}
                </code>

                <ol className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                  {ANDROID_INSTALL_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-3 text-xs">
                      <span className="font-mono font-semibold text-emerald-accent">
                        {item.step}
                      </span>
                      <p className="text-ink-secondary">
                        <strong className="font-medium text-ink-light">{item.title}:</strong>{' '}
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Columna derecha: Imagen panorámica real ocupando el 100% del ancho de su columna */}
          <div className="w-full lg:col-span-7">
            <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-deep shadow-[0_22px_50px_-18px_rgba(0,0,0,0.58)]">
              <img
                src={communityShowcaseImg}
                alt="Cartografía del Campus Matriz Manta en QGIS junto a la interfaz móvil offline de ULEAM Go Map"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
