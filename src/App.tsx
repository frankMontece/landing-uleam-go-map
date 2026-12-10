import { useCallback, useEffect, useState } from 'react';
import { AcademicCredits } from './components/AcademicCredits';
import { AdvantagesSection } from './components/AdvantagesSection';
import { CommunityShowcase } from './components/CommunityShowcase';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MetricsBand } from './components/MetricsBand';
import { Navbar } from './components/Navbar';
import { ProjectInfoSection } from './components/ProjectInfoSection';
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

    async function loadDownloadCount() {
      const { count } = await fetchDownloadCount(controller.signal);
      if (!controller.signal.aborted) {
        setDownloadCount((prev) => Math.max(prev, count));
        setIsLoadingCount(false);
      }
    }

    void loadDownloadCount();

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
    <div className="min-h-svh bg-slate-deep text-ink-light">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-emerald-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-footer"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal">
        <HeroSection
          downloadCount={downloadCount}
          isLoadingCount={isLoadingCount}
          isDownloading={isDownloading}
          onDownload={handleDownload}
        />
        <ProjectInfoSection />
        <AdvantagesSection />
        <CommunityShowcase
          isDownloading={isDownloading}
          onDownload={handleDownload}
        />
        <MetricsBand />
        <AcademicCredits />
      </main>

      <Footer />
    </div>
  );
}

export default App;
