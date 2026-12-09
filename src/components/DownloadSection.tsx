import {
  Check,
  Copy,
  Download,
  FileCheck2,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';

interface DownloadSectionProps {
  readonly downloadCount: number;
  readonly isLoadingCount: boolean;
  readonly isDownloading: boolean;
  readonly onDownload: () => void;
}

const OFFICIAL_SHA256 =
  'A7062C0F8B9927F55FF22395ABCA0C2A7981AA21F2A6298D537C6985120C0394';

interface InstallStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

const INSTALL_STEPS: readonly InstallStep[] = [
  {
    stepNumber: '01',
    title: 'Descargar archivo',
    description:
      'Pulsa el botón oficial para guardar el paquete Uleam_Go_Map.apk directamente en tu dispositivo Android.',
  },
  {
    stepNumber: '02',
    title: 'Permitir orígenes desconocidos',
    description:
      'Al abrir el APK, habilita en Ajustes la opción "Instalar aplicaciones desconocidas" para tu navegador o gestor de archivos.',
  },
  {
    stepNumber: '03',
    title: 'Instalar y navegar sin internet',
    description:
      'Confirma la instalación y abre ULEAM Go Map. Toda la base cartográfica ya está integrada y lista para usar offline.',
  },
];

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function DownloadSection({
  downloadCount,
  isLoadingCount,
  isDownloading,
  onDownload,
}: DownloadSectionProps) {
  const [copiedHash, setCopiedHash] = useState(false);

  const formattedCount = new Intl.NumberFormat('es-EC').format(downloadCount);

  const handleCopySha256 = async () => {
    const success = await copyTextToClipboard(OFFICIAL_SHA256);
    if (success) {
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2500);
    }
  };

  return (
    <section
      id="descargar"
      className="border-b border-hairline bg-canvas-soft py-16 sm:py-24"
      aria-labelledby="download-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Primary Download & Integrity Card */}
          <div
            className="rounded-2xl bg-canvas p-6 sm:p-8 lg:col-span-7"
            style={{ boxShadow: 'var(--shadow-card-float)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-tint bg-emerald-soft px-3 py-1 font-mono text-xs font-medium text-emerald-deep">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Android 8.0+ · APK Oficial
              </span>

              <div
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas-soft px-3 py-1"
                aria-live="polite"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-brand" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tabular-nums text-slate-ink">
                  {isLoadingCount ? '---' : formattedCount}
                </span>
                <span className="text-xs text-slate-muted">descargas</span>
              </div>
            </div>

            <h2
              id="download-heading"
              className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-slate-ink sm:text-4xl"
            >
              Descarga ULEAM Go Map v1.0.0.
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-body">
              Paquete binario verificado de lanzamiento (Diciembre 2026). Al pulsar el botón se
              iniciará la descarga directa de{' '}
              <code className="rounded bg-canvas-subtle px-1.5 py-0.5 font-mono text-sm text-slate-ink">
                Uleam_Go_Map.apk
              </code>
              .
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onDownload}
                disabled={isDownloading}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-emerald-brand px-7 text-base font-medium text-canvas shadow-sm transition-colors hover:bg-emerald-deep disabled:cursor-wait disabled:opacity-75"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isDownloading ? 'Preparando APK...' : 'Descargar APK (v1.0.0)'}
                </span>
              </button>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-muted">
                <FileCheck2 className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                Distribución gratuita · GitHub Releases
              </span>
            </div>

            {/* Official SHA-256 Verification Box */}
            <div className="mt-8 rounded-xl border border-hairline bg-canvas-soft p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-ink">
                    Integridad SHA-256 Oficial
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopySha256}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-canvas px-2.5 font-mono text-xs font-medium text-slate-ink transition-colors hover:border-slate-ink hover:bg-canvas-subtle"
                  aria-label="Copiar huella SHA-256 oficial"
                >
                  {copiedHash ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-brand" aria-hidden="true" />
                      <span className="text-emerald-deep">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-muted" aria-hidden="true" />
                      <span>Copiar hash</span>
                    </>
                  )}
                </button>
              </div>

              <code
                className="mt-2.5 block break-all rounded-lg border border-hairline bg-canvas px-3 py-2.5 font-mono text-xs leading-5 text-slate-body select-all"
                aria-label="Huella criptográfica SHA-256 del APK"
              >
                {OFFICIAL_SHA256}
              </code>

              <span className="sr-only" aria-live="polite">
                {copiedHash ? 'Huella SHA-256 copiada al portapapeles.' : ''}
              </span>
            </div>
          </div>

          {/* 3-Step Android Installation Guide */}
          <aside
            className="rounded-2xl border border-hairline bg-canvas p-6 sm:p-8 lg:col-span-5"
            style={{ boxShadow: 'var(--shadow-card-subtle)' }}
            aria-labelledby="install-guide-heading"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-deep">
              Guía rápida Android
            </p>
            <h3
              id="install-guide-heading"
              className="mt-2 text-xl font-semibold tracking-[-0.02em] text-slate-ink"
            >
              Instala el APK en 3 pasos.
            </h3>

            <ol className="mt-6 space-y-5">
              {INSTALL_STEPS.map((item) => (
                <li key={item.stepNumber} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-ink font-mono text-xs font-semibold text-emerald-bright">
                    {item.stepNumber}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-ink">{item.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-body">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
