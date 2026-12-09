import { Briefcase, GraduationCap, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface AudienceProfile {
  readonly code: string;
  readonly title: string;
  readonly badge: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly icon: LucideIcon;
}

const AUDIENCE_PROFILES: readonly AudienceProfile[] = [
  {
    code: '01',
    title: 'Estudiantes de nuevo ingreso y regulares',
    badge: 'Comunidad estudiantil',
    description:
      'Ubicación rápida de bloques académicos, laboratorios, aulas y servicios universitarios desde el primer día de clases.',
    highlights: [
      'Búsqueda directa por facultades, bloques y carreras',
      'Rutas peatonales desde cualquiera de las 4 puertas (P1–P4)',
    ],
    icon: GraduationCap,
  },
  {
    code: '02',
    title: 'Visitantes, aspirantes y público externo',
    badge: 'Casa Abierta',
    description:
      'Orientación intuitiva durante jornadas masivas como la Casa Abierta, sin requerir plan de datos ni señal Wi-Fi universitaria.',
    highlights: [
      'Guía paso a paso ideal para recorridos guiados y eventos',
      'Funciona inmediatamente tras instalar el APK sin registro',
    ],
    icon: Users,
  },
  {
    code: '03',
    title: 'Personal docente y administrativo',
    badge: 'Gestión y seguridad',
    description:
      'Consulta ágil de dependencias, accesos peatonales habilitados, recorridos accesibles sin escaleras y puntos de encuentro seguros.',
    highlights: [
      'Acceso en un toque a las 3 Zonas Seguras del campus',
      'Referencia cartográfica verificada del Campus Matriz Manta',
    ],
    icon: Briefcase,
  },
];

export function TargetAudience() {
  return (
    <section
      id="publico"
      className="border-b border-hairline bg-canvas-soft py-16 sm:py-24"
      aria-labelledby="audience-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-deep">
            Público objetivo
          </p>
          <h2
            id="audience-heading"
            className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-slate-ink sm:text-4xl"
          >
            Diseñado para toda la comunidad del Campus Matriz Manta.
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-body">
            Una herramienta pensada para eliminar la desorientación en recorridos cotidianos,
            eventos institucionales y situaciones de emergencia.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {AUDIENCE_PROFILES.map((profile) => {
            const Icon = profile.icon;
            return (
              <article
                key={profile.code}
                className="flex flex-col rounded-xl bg-canvas p-6 transition-shadow hover:shadow-md sm:p-7"
                style={{ boxShadow: 'var(--shadow-card-soft)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-tint bg-emerald-soft text-emerald-deep">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-slate-muted">{profile.code}</span>
                </div>

                <span className="mt-5 inline-flex w-fit rounded-full bg-canvas-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-body">
                  {profile.badge}
                </span>

                <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-slate-ink">
                  {profile.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-slate-body">{profile.description}</p>

                <ul className="mt-5 space-y-2 border-t border-hairline pt-4 text-xs leading-5 text-slate-body">
                  {profile.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-brand"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
