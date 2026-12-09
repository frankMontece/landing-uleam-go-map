import { useCallback, useEffect, useState } from 'react';
import { CampusMetrics } from './components/CampusMetrics';
import { DownloadSection } from './components/DownloadSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { TargetAudience } from './components/TargetAudience';
import {
  fetchDownloadCount,
  registerAndGetDownload,
} from './services/downloadService';

function triggerBrowserDownload(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Uleam_Go_Map.apk');
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function App() {
  const [downloadCount, setDownloadCount] = useState<number>(0);
  const [isLoadingCount, setIsLoadingCount] = useState<boolean>(true);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialStats() {
      const { count } = await fetchDownloadCount(controller.signal);
      if (!controller.signal.aborted) {
        setDownloadCount(count);
        setIsLoadingCount(false);
      }
    }

    void loadInitialStats();

    return () => {
      controller.abort();
    };
  }, []);

  const handleDownload = useCallback(async () => {
    if (isDownloading) {
      return;
    }

    setIsDownloading(true);
    setDownloadCount((prev) => prev + 1);

    try {
      const { count, downloadUrl } = await registerAndGetDownload();
      if (count !== null) {
        setDownloadCount(count);
      }
      triggerBrowserDownload(downloadUrl);
    } finally {
      setIsDownloading(false);
    }
  }, [isDownloading]);

  return (
    <div className="min-h-svh bg-canvas-soft text-slate-ink">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
      >
        Saltar al contenido principal
      </a>

      <Navbar isDownloading={isDownloading} onDownload={handleDownload} />

      <main id="contenido-principal">
        <HeroSection
          downloadCount={downloadCount}
          isLoadingCount={isLoadingCount}
          isDownloading={isDownloading}
          onDownload={handleDownload}
        />
        <TargetAudience />
        <FeaturesGrid />
        <CampusMetrics />
        <DownloadSection
          downloadCount={downloadCount}
          isLoadingCount={isLoadingCount}
          isDownloading={isDownloading}
          onDownload={handleDownload}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
