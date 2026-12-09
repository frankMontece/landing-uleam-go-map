import { Compass, ExternalLink, HeartHandshake } from 'lucide-react';

const DEVELOPER_TEAM: readonly string[] = [
  'Winter Manuel Povea Bravo',
  'Daiton Bernardo Campuzano Espinal',
  'Jose Manuel Castillo Loor',
  'Eduardo Josue Lopez Lopez',
  'Anthony Joel Macias Macias',
  'Frank Anthony Montece Cagua',
  'Pierina Natalia Peñaherrera Reyes',
];

const OFFICIAL_REPO_URL = 'https://github.com/WinterPovea/nav-uleam-campus';

export function Footer() {
  return (
    <footer className="bg-canvas py-14 text-slate-body sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Official Repository */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-ink text-emerald-bright">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base font-semibold tracking-tight text-slate-ink">
                  ULEAM Go Map
                </p>
                <p className="font-mono text-xs text-slate-muted">v1.0.0 · Diciembre 2026</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-body">
              Sistema Offline de Orientación y Navegación Peatonal para el Campus Matriz Manta de
              la Universidad Laica Eloy Alfaro de Manabí (ULEAM), Ecuador.
            </p>

            <a
              href={OFFICIAL_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-hairline bg-canvas-soft px-3.5 py-2 text-sm font-medium text-slate-ink transition-colors hover:border-slate-ink hover:bg-canvas-subtle"
            >
              <span>Repositorio oficial en GitHub</span>
              <ExternalLink className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
            </a>
          </div>

          {/* Developer Team */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-ink">
              Equipo Desarrollador
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-body">
              {DEVELOPER_TEAM.map((member) => (
                <li key={member} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-brand"
                    aria-hidden="true"
                  />
                  <span>{member}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Acknowledgement */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-ink">
              Agradecimiento Especial
            </h2>
            <div className="mt-4 rounded-xl border border-hairline bg-canvas-soft p-5">
              <div className="flex items-center gap-2 text-emerald-deep">
                <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs font-medium">
                  7mo Semestre · Inteligencia Artificial &ldquo;A&rdquo;
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-6 text-slate-body">
                A nuestros compañeros de 7mo semestre del curso de Inteligencia Artificial
                &ldquo;A&rdquo;, dirigidos por{' '}
                <strong className="font-medium text-slate-ink">Jennifer Vasquez Espinoza</strong>,
                por su apoyo en la organización y logística durante la Casa Abierta.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-slate-muted sm:flex-row sm:items-center">
          <p>ULEAM Go Map · Campus Matriz Manta, Ecuador.</p>
          <p className="font-mono">Cartografía OpenStreetMap (ODbL) · QGIS · Android</p>
        </div>
      </div>
    </footer>
  );
}
