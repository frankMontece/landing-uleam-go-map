import { DEVELOPER_TEAM } from '../constants/appData';

export function AcademicCredits() {
  return (
    <section
      id="equipo"
      className="border-t border-white/5 bg-slate-mid py-16 sm:py-20"
      aria-labelledby="credits-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Desarrollo multidisciplinario · ULEAM
          </p>
          <h2
            id="credits-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink-light sm:text-3xl"
          >
            Respaldo Académico y Equipo
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Lista ordenada del equipo desarrollador */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-secondary">
              Equipo Desarrollador
            </h3>

            <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
              {DEVELOPER_TEAM.map((member, index) => (
                <li
                  key={member}
                  className="flex items-baseline gap-3 text-sm text-ink-secondary"
                >
                  <span className="font-mono text-xs text-ink-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-ink-light">{member}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Agradecimiento institucional */}
          <div className="rounded-lg bg-slate-panel p-6 lg:col-span-5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Agradecimiento · Casa Abierta
            </h3>
            <p className="mt-3 text-sm leading-7 text-ink-secondary">
              Agradecemos a los compañeros de{' '}
              <strong className="font-medium text-ink-light">
                7mo semestre del curso de Inteligencia Artificial y Aplicaciones Moviles
                &ldquo;A&rdquo;
              </strong>
              , dirigidos por{' '}
              <strong className="font-medium text-ink-light">
                Jennifer Vasquez Espinoza
              </strong>
              , por la organización y logística durante la jornada de Casa Abierta en el Campus
              Matriz Manta y los docentes{' '}
              <strong className="font-medium text-ink-light">
                Joffre Edgardo Panchana Flores
              </strong>{' '}
              y{' '}
              <strong className="font-medium text-ink-light">
                Oscar Armando Gonzalez Lopez
              </strong>
              .
            </p>
            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-ink-muted">
              Campus Matriz Manta, Ecuador · Versión v1.0.0 — Diciembre 2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
