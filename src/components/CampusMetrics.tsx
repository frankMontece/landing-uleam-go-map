import { CheckCircle2, Layers, Map, MapPin, Waypoints } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface MetricItem {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
  readonly icon: LucideIcon;
}

const CAMPUS_METRICS: readonly MetricItem[] = [
  {
    value: '135',
    label: 'Nodos georreferenciados',
    detail: '74 puntos de conexión, 54 destinos, 4 puertas de entrada y 3 zonas seguras.',
    icon: MapPin,
  },
  {
    value: '185',
    label: 'Conexiones peatonales',
    detail: 'Senderos, pasillos y rampas mapeados con pesos de distancia y accesibilidad.',
    icon: Waypoints,
  },
  {
    value: '61',
    label: 'Lugares catalogados',
    detail: 'Facultades, bloques académicos, laboratorios, carreras y dependencias.',
    icon: Map,
  },
  {
    value: '118',
    label: 'Figuras de infraestructura',
    detail: 'Polígonos y geometrías vectoriales levantadas con QGIS y OpenStreetMap.',
    icon: Layers,
  },
  {
    value: '78',
    label: 'Pruebas unitarias',
    detail: 'Casos automatizados que validan rutas, heurísticas A*, Dijkstra y datos.',
    icon: CheckCircle2,
  },
];

export function CampusMetrics() {
  return (
    <section
      id="metricas"
      className="border-b border-slate-800 bg-slate-ink py-16 text-canvas sm:py-24"
      aria-labelledby="metrics-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-bright">
              Cartografía verificada
            </p>
            <h2
              id="metrics-heading"
              className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-canvas sm:text-4xl"
            >
              Métricas reales del Campus Matriz Manta.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-slate-300">
            Grafo peatonal levantado en campo y validado con pruebas unitarias para ofrecer
            resultados confiables en cada recorrido.
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CAMPUS_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex flex-col rounded-xl border border-slate-800 bg-slate-surface/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-emerald-bright" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-slate-400">OFFLINE DB</span>
                </div>

                <dd className="mt-5 font-mono text-4xl font-semibold tracking-tight tabular-nums text-canvas">
                  {metric.value}
                </dd>

                <dt className="mt-2 text-sm font-semibold text-emerald-tint">{metric.label}</dt>

                <p className="mt-2 text-xs leading-5 text-slate-300">{metric.detail}</p>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
