---
name: actualizar-informe
description: Actualización semanal del Árbol ROFÉ — registra los avances de la semana en arbol.data.ts, verifica en navegador, publica vía git push (Netlify despliega solo) y genera el mensaje-resumen no técnico para el equipo.
---

# Actualización semanal del Árbol ROFÉ

Objetivo: que el árbol publicado refleje la semana de trabajo Y que Samuel salga con un
mensaje listo para compartir con el equipo. La audiencia es **no técnica**: prioriza
claridad sobre precisión técnica en todos los textos.

## 1. Recolectar los avances

Si Samuel no los dio en el prompt, pregúntale:
- ¿Qué procesos se terminaron esta semana? (nombre + fecha + una línea de qué hace)
- ¿Qué avanzó sin terminarse? (¿cambia el % de alguna rama o del tronco?)
- ¿Hay tareas o frentes nuevos? ¿Algún brote (departamento) se convirtió en rama?
- ¿Hay entregables públicos nuevos con URL? (serán frutos)

## 2. Editar SOLO `src/data/arbol.data.ts`

No hay que tocar componentes; la geometría se recalcula sola. Checklist:

- [ ] Hojas terminadas: `estado: 'completado'` + `fecha: 'YYYY-MM-DD'`.
- [ ] Hojas nuevas: agregarlas al array `hojas` de su rama (id único en kebab-case).
- [ ] `progreso` de las ramas afectadas y del `tronco` (0–100).
- [ ] Un hito nuevo en `hitos` por cada logro relevante — su campo `nodo` debe ser el
      id de una hoja/rama/tronco que exista.
- [ ] `meta.corteDatos` = fecha de hoy.
- [ ] `kpis` si cambió alguna cifra (procesos en producción, participantes, etc.).
- [ ] Entregable público nuevo → campo `fruto: { etiqueta, url }` en su hoja.
- [ ] Revisar el `tour` si el logro amerita mención en el modo presentación.

Reglas duras:
- **Cero PII**: solo cifras agregadas y nombres de procesos. Nada de nombres, cédulas
  ni correos de participantes (el repo es público).
- No dejar `[EDITAR]` en contenido nuevo; si falta un dato, preguntar.
- Los textos `detalle` deben decir qué gana la fundación, no qué tecnología se usó
  ("Antes: descargas manuales" comunica más que "pipeline ETL").

## 3. Verificar (obligatorio antes de publicar)

1. `npm run build` debe pasar (incluye typecheck).
2. `npm run preview` y abrir el sitio: cada nodo nuevo debe mostrar tooltip al hover,
   abrir su ficha al clic, y aparecer en el panel 📋 Actividades con su fecha.
3. Si se agregó un fruto: el clic debe abrir la URL correcta.

## 4. Publicar

```bash
git add -A
git commit -m "avance YYYY-MM-DD: <resumen corto de la semana>"
git push origin main
```

El push a `main` dispara el deploy automático en Netlify (no hay paso manual).
Confirmar con Samuel antes del push si el diff toca algo más que `arbol.data.ts`.

## 5. Generar el mensaje para el equipo (no saltarse este paso)

Redactar un mensaje corto (5–10 líneas, tono cercano, sin jerga) que Samuel pueda pegar
en WhatsApp o correo:

- Qué quedó funcionando esta semana (viñetas con lenguaje de resultado).
- Qué sigue la próxima semana.
- Cierre con el link del árbol publicado y la invitación: "cada elemento del árbol es
  clickeable; el botón 📋 Actividades lo muestra todo como lista".

Este mensaje es tan importante como el deploy: es la respuesta directa al feedback de
comunicación que recibió Samuel.
