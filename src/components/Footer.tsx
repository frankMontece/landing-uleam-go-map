import { Check, Compass, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import {
  APP_VERSION,
  OFFICIAL_REPO_URL,
  OFFICIAL_SHA256,
  copyToClipboard,
} from '../constants/appData';

export function Footer() {
  const [copiedHash, setCopiedHash] = useState(false);

  const handleCopySha = async () => {
    const ok = await copyToClipboard(OFFICIAL_SHA256);
    if (ok) {
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2400);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-slate-footer py-8 text-ink-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5 text-ink-light">
          <Compass className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
          <span className="text-sm font-semibold">ULEAM Go Map</span>
          <span className="font-mono text-xs text-ink-muted">{APP_VERSION}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <a
            href={OFFICIAL_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink-light"
          >
            <span>GitHub Oficial</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopySha}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-ink-light"
            aria-label="Copiar huella SHA-256 oficial"
          >
            {copiedHash ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-accent" aria-hidden="true" />
                <span className="text-emerald-accent">SHA-256 copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>SHA-256: {OFFICIAL_SHA256.slice(0, 10)}…</span>
              </>
            )}
          </button>

          <span className="text-ink-muted">
            Proyecto Académico ULEAM · Diciembre 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
