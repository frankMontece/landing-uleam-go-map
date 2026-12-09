import { Accessibility, Compass, Database, Route } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface AdvantageItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

const ADVANTAGES: readonly AdvantageItem[] = [
  {
    id: 'offline',
    title: 'Operación 100% Offline',
    description:
      'Nodos, rutas, lugares y geometrías almacenados localmente en SQLite (Room) para navegar sin datos móviles ni Wi-Fi.',
    icon: Database,
  },
  {
    id: 'astar',
    title: 'Rutas Óptimas con Algoritmo A*',
    description:
      'Calcula el camino peatonal más corto desde puertas P1–P4, cualquier punto del mapa o GPS con tiempo estimado e indicaciones.',
    icon: Route,
  },
  {
    id: 'dijkstra',
    title: 'Accesibilidad y Zonas Seguras (Dijkstra)',
    description:
      'Filtro para evitar escaleras en los recorridos y botón dedicado de Zona Segura hacia el punto de encuentro más cercano.',
    icon: Accessibility,
  },
  {
    id: 'gps',
    title: 'GPS Suavizado y Brújula',
    description:
      'Detección automática de llegada (radio de 15 m), aviso fuera del campus (>100 m) y recálculo dinámico ante desvíos (>15 m).',
    icon: Compass,
  },
];

export function AdvantagesSection() {
  return (
    <section
      id="ventajas"
      className="scroll-mt-20 border-t border-white/5 bg-slate-deep py-16 sm:py-20"
      aria-labelledby="advantages-heading"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2
            id="advantages-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-ink-light sm:text-3xl"
          >
            Ventajas del Sistema
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-ink-muted">
            Capacidades técnicas diseñadas para operar con precisión constante en el Campus Matriz
            Manta, incluso con Modo Simulación y tema adaptable claro/oscuro.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-panel text-ink-light">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink-light">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
