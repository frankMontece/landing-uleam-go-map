interface MetricColumn {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

const METRICS: readonly MetricColumn[] = [
  {
    value: '135',
    label: 'Nodos georreferenciados',
    detail: '74 conexión · 54 destinos · 4 puertas · 3 zonas seguras',
  },
  {
    value: '185',
    label: 'Conexiones peatonales',
    detail: 'Senderos, pasillos y rampas mapeados en campo',
  },
  {
    value: '61',
    label: 'Lugares catalogados',
    detail: 'Facultades, bloques académicos y carreras',
  },
  {
    value: '118 / 78',
    label: 'Figuras y pruebas',
    detail: '118 figuras de infraestructura y 78 pruebas unitarias',
  },
];

export function MetricsBand() {
  return (
    <section
      id="metricas"
      className="scroll-mt-20 border-t border-white/10 bg-slate-deep py-12 sm:py-14"
      aria-labelledby="metrics-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="metrics-heading" className="sr-only">
          Métricas reales del Campus Matriz Manta
        </h2>

        <dl className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-5 first:pt-0 last:pb-0 sm:px-5 sm:py-4 lg:py-1 lg:first:pl-0 lg:last:pr-0"
            >
              <dd className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-ink-light">
                {metric.value}
              </dd>
              <dt className="mt-1.5 text-sm font-medium text-ink-light">{metric.label}</dt>
              <p className="mt-1 text-xs leading-5 text-ink-muted">{metric.detail}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
