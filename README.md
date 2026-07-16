# Árbol ROFÉ — Ecosistema de Automatización e IA

Página web de una sola vista: un **árbol vivo, animado e interactivo** que representa todo el
ecosistema de automatización e IA construido para la Fundación ROFÉ. Pensado para presentar a
dirección (perfil no técnico) en menos de 5 minutos.

- **Importancia = cercanía al tronco.** El tronco es la BD central (la unión de toda la data);
  las ramas bajas y gruesas son lo prioritario y avanzado; las ramas altas y delgadas con
  yemas son el futuro; las raíces son la infraestructura invisible.
- 100% estático (sin backend). `npm run build` produce un sitio deployable a Netlify tal cual.

## Correr en local

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173
```

## Build para producción / Netlify

```bash
npm run build    # genera dist/  (typecheck + bundle)
npm run preview  # sirve dist/ localmente para revisar
```

Deploy en Netlify: **Build command** `npm run build` · **Publish directory** `dist`.
(El `base: './'` en `vite.config.ts` permite servir desde cualquier subruta.)

## Cómo actualizar el avance (lo único que se edita)

**Todo el contenido vive en `src/data/arbol.data.ts`.** No hay que tocar componentes.

- **Marcar un proceso como terminado:** cambia `estado: 'pendiente'` → `'completado'` en la
  hoja correspondiente (y agrega `fecha`). Estados válidos: `'completado'`, `'en-progreso'`,
  `'pendiente'`.
- **Ajustar el % de avance de una rama o del tronco:** edita su campo `progreso` (0–100).
- **Agregar una tarea nueva:** añade un objeto `hoja` al array `hojas` de la rama que
  corresponda. La geometría (posición de la hoja en el follaje) se calcula sola.
- **Agregar una rama nueva (p. ej. un departamento que pasó de brote a rama):** añade un
  objeto al array `ramas`. El orden del array = prioridad: índice 0 se dibuja como la rama más
  baja y gruesa; el último índice, como la más alta y delgada. El árbol se redibuja solo.
- **Departamentos futuros (brotes/yemas):** array `brotes` dentro de la rama "Consultoría IA".
- **KPIs, roles, ahorro, uso de IA, hitos y narrativa del tour:** sus propios objetos
  exportados al final del archivo (`kpis`, `roles`, `ahorro`, `usoIA`, `hitos`, `tour`).
- El **avance global** del header y los estados de cada rama se **calculan** desde los datos
  (no están escritos a mano). Ver `progresoGlobal()` en `src/lib/geometria.ts`.

> Los datos que faltan por confirmar están marcados con `[EDITAR]` (p. ej. cifras de ahorro y
> la URL del pseudonimizador). Ajústalos antes de presentar.

## Interacciones

- **Pasar el mouse por cualquier elemento** muestra un tooltip con su nombre, estado y qué
  pasa al hacer clic — no hace falta adivinar qué es cada hoja.
- **Clic en cualquier nodo** (raíz, tronco, anillo, rama, hoja, fruto, brote, o la etiqueta
  de texto de una rama) → panel lateral con Qué es / Qué se logró / Qué falta / Valor / enlaces.
- **📋 Actividades** (arriba izq., botón verde): todo el árbol como **lista legible** —
  cada actividad con su estado (✓ Hecho / ● En curso / ○ Futuro), fecha y descripción.
  Clic en cualquier fila abre su ficha y enfoca el nodo en el árbol. Ideal para quien
  prefiere leer el avance en orden en vez de explorar el dibujo.
- Al cargar aparece una **pista de uso** ("Toca cualquier hoja…") que desaparece con la
  primera interacción.
- **Frutos ámbar** = entregables públicos en vivo; el clic abre el link en pestaña nueva.
- **Filtros** (arriba der.): Todo / Hecho / En curso / Futuro — atenúan lo que no aplica.
- **Timeline inferior:** clic en un hito resalta su nodo en el árbol.
- **Paneles** (arriba izq.): Roles · Ahorro · IA.
- **Modo presentación:** botón **▶ Presentar** o tecla **P**. Tour guiado de 8 pasos con
  **← →** y **Esc** para salir.
- **Saltar intro:** botón visible durante los primeros segundos (o respeta
  `prefers-reduced-motion` automáticamente).

## Estructura

```
src/
├── data/arbol.data.ts      ← ÚNICO archivo a editar para actualizar el avance
├── lib/
│   ├── geometria.ts        ← genera los paths orgánicos (tronco/ramas/hojas/raíces) desde los datos
│   ├── formas.ts           ← forma de hoja (almendra) y venas
│   ├── tipos.ts            ← tipos TS compartidos
│   ├── detalle.ts          ← arma el contenido del panel lateral por tipo de nodo
│   └── anim.ts             ← tiempos de la secuencia + contexto de animación
├── components/
│   ├── Arbol.tsx  Tronco.tsx  Rama.tsx  Hoja.tsx  Raices.tsx
│   ├── KpiBar.tsx  Drawer.tsx  Timeline.tsx  Leyenda.tsx  Modal.tsx
│   ├── PanelRoles.tsx  PanelAhorro.tsx  PanelIA.tsx  Tour.tsx
│   └── ...
└── App.tsx                 ← orquesta estado, filtros, tour y paneles
```

## Notas técnicas

- **Stack:** Vite + React + TypeScript + Tailwind CSS v4 + framer-motion.
- **El árbol es SVG artesanal:** los troncos y ramas son "listones" bézier con grosor
  decreciente generados por fórmula (`ribbon()` en `geometria.ts`). No se usa ningún layout
  automático de grafos (d3.tree, dagre, mermaid, react-flow).
- **Animaciones** con transform/opacity (60 fps): crecimiento al cargar + vaivén idle;
  respeta `prefers-reduced-motion`.
- **Cero PII:** solo cifras agregadas y nombres de procesos.
- El MCP de 21st.dev (Magic) no estaba disponible al construir esto; los componentes de UI
  (drawer, KPIs, modales, badges, tour) están hechos a mano en estética dark tipo shadcn/ui.
  Se pueden reemplazar por componentes de 21st.dev sin tocar la lógica del árbol.
