# Plan Maestro de Desarrollo: Landing Page ULEAM Go Map

**Proyecto:** ULEAM Go Map — Sistema Offline de Orientación y Navegación Peatonal (Campus Matriz Manta, Ecuador)

**Stack:** React 18 + Vite + TypeScript + Tailwind CSS v4 + Vercel Serverless Functions (`/api`) + Supabase (PostgreSQL)

**Entorno de Ejecución:** Antigravity IDE (Optimizado para mínimo consumo de tokens)

## 1. Reglas Inquebrantables del Agente (System Rules)

1. **Uso Obligatorio y Permanente de Skills Locales:**
   Antes de diseñar, escribir o modificar **cualquier archivo del frontend (`src/`)**, debes leer y aplicar estrictamente las reglas contenidas en las siguientes rutas locales del repositorio:
   - `.agent/skills/clean-code/SKILL.md` → Código limpio, funciones pequeñas, responsabilidad única y cero código muerto.

   - `.agent/skills/modern-web-guidance/SKILL.md` → Semántica HTML5, accesibilidad (WCAG), rendimiento web y Core Web Vitals.

   - `.agent/skills/design-system/SKILL.md` → Jerarquía visual, espaciado consistente, contraste y estructura de componentes.

   - `.agent/skills/impeccable/SKILL.md` → Pulido estético de nivel producción, tipografía y micro-interacciones refinadas.

2. **Protocolo Estricto de Ahorro de Tokens:**
   - **Prohibido realizar búsquedas externas o leer carpetas irrelevantes.** Usa exclusivamente los archivos `.md` dentro de `.agent/skills/` y este documento.

   - **No modifiques ni elimines** ningún archivo dentro de `.agent/skills/`.

   - **Respuestas directas sin relleno:** No redactes explicaciones teóricas largas antes ni después del código. Entrega directamente los archivos y comandos solicitados.

   - **Archivos completos (Zero-Truncation):** Nunca uses comentarios como `// ... resto del código`. Escribe cada archivo de principio a fin en una sola pasada para evitar turnos de corrección.

   - **Ejecución por Checkpoints:** Avanza estrictamente fase por fase y valida con `npm run build` antes de dar por concluida la interfaz.

3. **Reglas de Seguridad (Zero-Leak):**
   - **Jamás** uses el prefijo `VITE_` para variables sensibles.

   - La clave `SUPABASE_SERVICE_ROLE_KEY` solo puede ser importada y ejecutada dentro de `api/download.ts` (entorno servidor de Vercel), nunca en el código cliente (`src/`).

   - Mantén `.env*` incluido en `.gitignore`.

## 2. Fase 0: Inicialización de Repositorio y Dependencias

Ejecuta estos pasos en la terminal de la raíz del proyecto (`landing-uleam-go-map`) respetando la carpeta `.agent/` existente:

### 2.1. Crear el proyecto base Vite + React + TypeScript

```
npm create vite@latest temp-app -- --template react-ts
cp -r temp-app/* .
cp temp-app/.gitignore .
rm -rf temp-app

```

_(En PowerShell de Windows, mueve el contenido de `temp-app` hacia la raíz `.` sin sobrescribir `.agent` y elimina `temp-app`)._

### 2.2. Instalar dependencias exactas (Producción y Desarrollo)

```
npm install lucide-react @supabase/supabase-js
npm install -D tailwindcss @tailwindcss/vite @vercel/node

```

### 2.3. Crear `.env.local` para desarrollo local y Variables de Entorno en Vercel

Crea el archivo `.env.local` en la raíz (y registra estas mismas 4 variables en **Vercel Dashboard -> Settings -> Environment Variables**):

```
SUPABASE_URL=https://siyycebushtnbdqmoibv.supabase.co
SUPABASE_ANON_KEY=TU_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=TU_SUPABASE_SERVICE_ROLE_KEY
APK_DOWNLOAD_URL=https://github.com/WinterPovea/nav-uleam-campus/releases/download/v1.0.0/Uleam_Go_Map.apk

```

## 3. Especificación del Backend Serverless (`/api`)

El backend consta de dos funciones _serverless_ ligeras en Vercel conectadas a la tabla `public.download_stats` (`id = 'apk_main'`) de Supabase:

### 3.1. `api/downloads.ts` (`GET`)

- **Función:** Lee el contador actual de descargas.

- **Implementación:** Inicializa el cliente de Supabase con `process.env.SUPABASE_URL` y `process.env.SUPABASE_ANON_KEY`. Ejecuta `.from('download_stats').select('total_downloads').eq('id', 'apk_main').single()`.

- **Respuesta:** Devuelve HTTP `200` con `{ "count": number }` (si hay error de red, devuelve `{ "count": 0 }` sin romper el frontend).

### 3.2. `api/download.ts` (`POST`)

- **Función:** Incrementa de forma atómica el contador de descargas y entrega la URL del binario.

- **Implementación:**
  1. Control anti-spam ligero en memoria por IP (`x-forwarded-for`): si la misma IP solicitó descarga en los últimos 30 segundos, no incrementa el contador pero **sí** entrega la URL de descarga.

  2. Si pasa el filtro, inicializa Supabase con `process.env.SUPABASE_SERVICE_ROLE_KEY` y ejecuta `supabase.rpc('increment_downloads', { row_id: 'apk_main' })`.

  3. **Mecanismo Fail-Safe:** Incluso si Supabase tarda o falla, siempre responde HTTP `200` con `{ "count": number | null, "downloadUrl": process.env.APK_DOWNLOAD_URL }` para garantizar que ningún usuario se quede sin descargar el APK.

### 3.3. `vercel.json` (Seguridad y Enrutamiento)

Configurar cabeceras HTTP de seguridad en `vercel.json`:

- `X-Content-Type-Options: nosniff`

- `X-Frame-Options: DENY`

- `Referrer-Policy: strict-origin-when-cross-origin`

## 4. Especificación del Frontend y Contenido Oficial

Al construir cada componente de `src/`, **aplica obligatoriamente las directrices de `.agent/skills/`** (Clean Code, Modern Web Guidance, Design System e Impeccable).

### 4.1. Arquitectura de Archivos (`src/`)

```
src/
├── components/
│   ├── Navbar.tsx             # Marca ULEAM Go Map, enlaces de anclaje y botón rápido de descarga
│   ├── HeroSection.tsx        # Título principal, propuesta offline, botón descarga + contador en vivo
│   ├── TargetAudience.tsx     # 3 tarjetas: Estudiantes, Visitantes (Casa Abierta), Docentes/Admin
│   ├── FeaturesGrid.tsx       # 5 capacidades técnicas de la app Android
│   ├── CampusMetrics.tsx      # Métricas cartográficas reales del campus matriz Manta
│   ├── DownloadSection.tsx    # Descarga directa APK, contador real, hash SHA-256 copiable y guía Android
│   └── Footer.tsx             # Créditos del equipo, agradecimiento 7mo IA "A" y enlace a GitHub
├── services/
│   └── downloadService.ts     # Cliente fetch tipado para GET /api/downloads y POST /api/download
├── types/
│   └── stats.ts               # Interfaces DownloadStatsResponse y TriggerDownloadResponse
├── App.tsx                    # Ensamblaje limpio de secciones
├── main.tsx
└── index.css                  # @import "tailwindcss"; + variables CSS de tema

```

### 4.2. Datos Oficiales Obligatorios a Mostrar en la Interfaz

- **Identidad:** **ULEAM Go Map** — _Sistema Offline de Orientación y Navegación Peatonal_ (Campus Matriz Manta, Ecuador • Versión v1.0.0 — Diciembre 2026).

- **Propósito:** Facilitar la orientación y el desplazamiento peatonal dentro del campus matriz de la Universidad Laica Eloy Alfaro de Manabí (ULEAM) mediante una aplicación móvil Android 100% offline, calculando rutas óptimas sin depender de conexión a internet ni servicios externos de mapas.

- **Público Objetivo (`TargetAudience.tsx`):**
  1. _Estudiantes de nuevo ingreso y regulares:_ Ubicación rápida de bloques académicos, laboratorios, aulas y servicios universitarios.

  2. _Visitantes, aspirantes y público externo:_ Orientación intuitiva durante jornadas masivas como la **Casa Abierta**.

  3. _Personal docente y administrativo:_ Consulta ágil de dependencias, accesos peatonales y puntos de encuentro seguros.

- **Características Técnicas (`FeaturesGrid.tsx`):**
  1. _Operación 100% Offline:_ Todos los nodos, rutas, lugares y geometrías residen localmente en base de datos SQLite (Room).

  2. _Cálculo Inteligente con Algoritmo A_:\* Traza el camino peatonal más corto desde puertas P1–P4, punto en mapa o GPS con tiempo estimado e indicaciones paso a paso.

  3. _Accesibilidad y Zonas Seguras (Dijkstra):_ Filtro para evitar escaleras en los recorridos y botón dedicado de **Zona Segura** al punto de encuentro más cercano.

  4. _GPS Suavizado y Brújula:_ Aviso si el usuario está fuera del campus (>100 m), detección de llegada (radio de 15 m) y recálculo dinámico ante desvíos (>15 m).

  5. _Modo Simulación y Tema Adaptable:_ Demostración de recorridos virtuales sin caminar el campus e interfaz compatible con Modo Claro, Modo Oscuro o tema del sistema.

- **Métricas del Campus (`CampusMetrics.tsx`):**
  - **135** Nodos georreferenciados (74 puntos de conexión, 54 destinos, 4 puertas de entrada, 3 zonas seguras)

  - **185** Conexiones peatonales mapeadas

  - **61** Lugares catalogados (facultades, bloques y carreras)

  - **118** Figuras de infraestructura y **78** casos de prueba unitarios automatizados

- **Stack Tecnológico Android (Badge informativo):** Android 8.0+, Kotlin, Jetpack Compose, Room (SQLite), QGIS y OpenStreetMap (ODbL).

- **Descarga, Contador e Integridad (`DownloadSection.tsx`):**
  - Contador dinámico sincronizado con `/api/downloads` que incrementa visualmente al instante al pulsar **Descargar APK (v1.0.0)** y dispara la descarga de `Uleam_Go_Map.apk`.

  - Visor con botón de copiado rápido para la huella oficial **SHA-256**:
    `A7062C0F8B9927F55FF22395ABCA0C2A7981AA21F2A6298D537C6985120C0394`

  - Guía rápida en 3 pasos para instalar el APK en Android (_Descargar archivo -> Permitir instalación de orígenes desconocidos -> Instalar_).

- **Créditos y Footer (`Footer.tsx`):**
  - **Equipo Desarrollador:** Winter Manuel Povea Bravo, Daiton Bernardo Campuzano Espinal, Jose Manuel Castillo Loor, Eduardo Josue Lopez Lopez, Anthony Joel Macias Macias, Frank Anthony Montece Cagua, Pierina Natalia Peñaherrera Reyes.

  - **Agradecimiento:** Compañeros de 7mo semestre del curso de Inteligencia Artificial "A" (dirigidos por Jennifer Vasquez Espinoza) por la organización y logística en la Casa Abierta.

  - **Repositorio Oficial App:** `https://github.com/WinterPovea/nav-uleam-campus`

## 5. Prompts de Ejecución en Antigravity IDE (Orden Estricto)

Usa exactamente estos dos prompts en el chat de Antigravity IDE para construir todo el proyecto con el menor consumo de tokens:

### Prompt 1 (Infraestructura, Backend y Servicios):

> _"Lee `DESARROLLO_LANDING_ULEAM_GOMAP.md` y las skills en `.agent/skills/`. Ejecuta la **Fase 0** (configuración de Tailwind, `vercel.json`, `index.html`) y la **Sección 3** (`api/downloads.ts`, `api/download.ts`, `src/types/stats.ts` y `src/services/downloadService.ts`). Entrega todos los archivos completos y detente al finalizar."_

### Prompt 2 (Frontend Completo aplicando Skills Locales):

> _"Lee todas las skills en `.agent/skills/` (`clean-code`, `modern-web-guidance`, `design-system`, `impeccable`) y construye todos los componentes de la **Sección 4** (`Navbar`, `HeroSection`, `TargetAudience`, `FeaturesGrid`, `CampusMetrics`, `DownloadSection`, `Footer` y `App.tsx`) usando los datos oficiales del documento. Ejecuta `npm run build` para verificar que compila sin errores."_
