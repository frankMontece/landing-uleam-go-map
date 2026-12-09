import {
  Accessibility,
  Compass,
  Database,
  PlayCircle,
  Route,
  Smartphone,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface TechnicalFeature {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
  readonly spanClass: string;
}

const TECHNICAL_FEATURES: readonly TechnicalFeature[] = [
  {
    id: 'offline',
    tag: 'Room · SQLite Local',
    title: 'Operación 100% Offline',
    description:
      'Todos los nodos, rutas, lugares y geometrías del campus residen localmente en base de datos SQLite gestionada con Room. Cero consumo de datos móviles.',
    icon: Database,
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'astar',
    tag: 'Algoritmo A*',
    title: 'Cálculo Inteligente de Rutas',
    description:
      'Traza el camino peatonal más corto desde las puertas P1–P4, cualquier punto seleccionado en el mapa o tu ubicación GPS, con tiempo estimado e indicaciones paso a paso.',
    icon: Route,
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'dijkstra',
    tag: 'Algoritmo Dijkstra',
    title: 'Accesibilidad y Zonas Seguras',
    description:
      'Incluye filtro dedicado para evitar escaleras en los recorridos y botón de acceso rápido a Zona Segura que enruta hacia el punto de encuentro más cercano.',
    icon: Accessibility,
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'gps',
    tag: 'Sensores · Precisión',
    title: 'GPS Suavizado y Brújula',
    description:
      'Notifica automáticamente si el usuario está fuera del campus (>100 m), detecta la llegada al destino en un radio de 15 m y recalcula dinámicamente ante desvíos (>15 m).',
    icon: Compass,
    spanClass: 'lg:col-span-3',
  },
  {
    id: 'simulation',
    tag: 'UX · Adaptabilidad',
    title: 'Modo Simulación y Tema Adaptable',
    description:
      'Permite demostrar recorridos virtuales sin caminar físicamente por el campus e integra soporte completo para Modo Claro, Modo Oscuro o tema del sistema.',
    icon: PlayCircle,
    spanClass: 'lg:col-span-3',
  },
];

const TECH_STACK: readonly string[] = [
  'Android 8.0+',
  'Kotlin',
  'Jetpack Compose',
  'Room (SQLite)',
  'QGIS',
  'OpenStreetMap (ODbL)',
];

export function FeaturesGrid() {
  return (
    <section
      id="capacidades"
      className="border-b border-hairline bg-canvas py-16 sm:py-24"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-deep">
            Capacidades técnicas
          </p>
          <h2
            id="features-heading"
            className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-slate-ink sm:text-4xl"
          >
            Ingeniería móvil enfocada en precisión y autonomía.
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-body">
            Cada componente de ULEAM Go Map está optimizado para operar sin dependencias externas,
            incluso en zonas con cobertura limitada o congestión de red.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {TECHNICAL_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.id}
                className={`flex flex-col rounded-xl bg-canvas-soft p-6 transition-colors hover:bg-canvas sm:p-7 ${feature.spanClass}`}
                style={{ boxShadow: 'var(--shadow-card-subtle)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-ink text-emerald-bright">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-slate-muted">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-slate-ink">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-body">{feature.description}</p>
              </article>
            );
          })}
        </div>

        {/* Official Android Tech Stack Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-hairline bg-canvas-soft px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <Smartphone className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-ink">
              Stack Tecnológico Android
            </span>
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Tecnologías de la aplicación Android">
            {TECH_STACK.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-slate-body"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
