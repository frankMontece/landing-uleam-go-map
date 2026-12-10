import { ExternalLink, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import informationImg from '../assets/information.webp';
import { OFFICIAL_REPO_URL } from '../constants/appData';

export function ProjectInfoSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef<boolean>(false);

  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        if (!entry.isIntersecting) {
          video.pause();
          video.muted = true;
          setIsPlaying(false);
          setIsMuted(true);
          return;
        }

        if (!userPausedRef.current) {
          video.muted = true;
          setIsMuted(true);
          void video
            .play()
            .then(() => {
              setIsPlaying(true);
            })
            .catch(() => {
              setIsPlaying(false);
            });
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused) {
      userPausedRef.current = false;
      void video
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleAudio = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      void video
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  return (
    <section
      id="informacion"
      className="scroll-mt-20 border-t border-white/5 bg-slate-mid py-14 sm:py-20"
      aria-labelledby="info-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Columna izquierda: Video promocional vertical 9:16 */}
          <div className="w-full lg:col-span-7">
            <div
              ref={containerRef}
              className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[28px] border border-white/15 bg-slate-deep shadow-[0_24px_56px_-18px_rgba(0,0,0,0.65)] sm:max-w-[330px]"
            >
              <video
                ref={videoRef}
                src="/promo-uleam-go-map.mp4"
                poster={informationImg}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                aria-label="Video promocional de navegación peatonal offline en ULEAM Go Map"
                className="block h-full w-full object-contain"
              />

              {/* Botón flotante de reproducir / pausar */}
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
                className="absolute bottom-4 left-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-deep/85 text-ink-light shadow-lg backdrop-blur-md transition-colors hover:border-white/30 hover:bg-slate-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 translate-x-0.5 text-emerald-accent" aria-hidden="true" />
                )}
              </button>

              {/* Botón flotante de audio */}
              <button
                type="button"
                onClick={handleToggleAudio}
                aria-pressed={!isMuted}
                aria-label={
                  isMuted
                    ? 'Activar sonido del video promocional'
                    : 'Silenciar video promocional'
                }
                className="absolute bottom-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-deep/85 text-ink-light shadow-lg backdrop-blur-md transition-colors hover:border-white/30 hover:bg-slate-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4 text-emerald-accent" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Columna derecha: Panel de contraste tonal (Información) */}
          <div className="rounded-2xl bg-slate-panel p-7 sm:p-10 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Arquitectura del proyecto
            </p>
            <h2
              id="info-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink-light sm:text-3xl"
            >
              Información
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink-secondary">
              ULEAM Go Map facilita la orientación y el desplazamiento peatonal dentro del Campus
              Matriz Manta de la Universidad Laica Eloy Alfaro de Manabí mediante una aplicación
              Android 100% offline.
            </p>

            <p className="mt-3 text-sm leading-7 text-ink-secondary">
              Toda la red peatonal, facultades, bloques, puertas de ingreso y geometrías se
              almacenan localmente en una base de datos SQLite gestionada con Room, calculando rutas
              óptimas sin depender de conexión a internet ni servicios externos de mapas.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 font-mono text-xs text-ink-muted">
              <span>Kotlin</span>
              <span aria-hidden="true">·</span>
              <span>Jetpack Compose</span>
              <span aria-hidden="true">·</span>
              <span>Room SQLite</span>
              <span aria-hidden="true">·</span>
              <span>QGIS</span>
            </div>

            <div className="mt-6">
              <a
                href={OFFICIAL_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-light underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                <span>WinterPovea/nav-uleam-campus</span>
                <ExternalLink className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
