# Unidad 1 · Grado 6.º · Dignidad — actividades y criterios de finalización

Fuente: Documento Maestro (§6.4, §8.4, §8.5) y documento «Resumen y Unidad 1 Dignidad» (§7, §8).
Implementación: `estudiante.html` (arreglos `activities` y `lessonData`).

> **Supuestos marcados con (S):** son decisiones tomadas para poder implementar y deben validarse con el docente.

## Estructura: 8 semanas

La unidad dura 8 semanas. Cada semana agrupa 1 o más actividades (`weeks` y `activity.week` en `estudiante.html`).
Una semana queda completa cuando todas sus actividades están completas. Por ahora cada semana tiene una actividad; para agregar otra a una semana basta con crearla en `activities`/`lessonData` con el mismo `week`, en el orden en que debe hacerse.

| Semana | Momento | Actividades |
|---|---|---|
| 1 | Comprender | ¿Qué es la dignidad? |
| 2 | Discernir | ¿Qué decisión tomarías? |
| 3 | Reflexionar | Mis palabras y acciones pueden dignificar o herir |
| 4 | Aplicar | Mi compromiso con la dignidad |
| 5 | Practicar | Acciones cotidianas de respeto |
| 6 | Transferir | La dignidad también se cuida en entornos digitales |
| 7 | Conectar | El precio es… |
| 8 | Reflexionar | Lo que estoy aprendiendo: dignidad en acción |

## Cómo funciona la finalización

Cada actividad está dividida en pasos. El botón «Continuar» solo se habilita cuando el paso cumple su condición:

| Tipo de paso | Condición para avanzar |
|---|---|
| `intro` (lectura/caso) | Ninguna. |
| `link` (juego externo) | Ninguna. Abrir el enlace solo registra `openedAt` como indicador de acceso. |
| `question` (opción múltiple) | Elegir una respuesta. No se exige acertar: la retroalimentación explica por qué. (S) |
| `write` (respuesta abierta) | Al menos `minChars` caracteres (20–30). (S) |
| `pick` (selección múltiple) | Entre `min` y `max` opciones y **ninguna** opción que vulnere la dignidad. |
| `form` (varias preguntas) | Todas las preguntas obligatorias con al menos `minChars` caracteres (10–25). (S) |

La actividad queda completada al terminar el último paso. La siguiente actividad se desbloquea en orden.
Los mínimos de caracteres solo evitan respuestas vacías; no evalúan la calidad. La valoración la hace el docente.

## Criterios por actividad

| Semana | Actividad | Tiempo (S) | Evidencia registrada | Criterio de finalización |
|---|---|---|---|---|
| 1 | ¿Qué es la dignidad? | 30 min | Respuesta a la pregunta de comprensión + `ownWords` | Lee, responde y explica con sus palabras qué significa que toda persona tiene dignidad. |
| 2 | ¿Qué decisión tomarías? | 25 min | 2 elecciones + `reason` | Elige una alternativa en cada situación y da una razón coherente. |
| 3 | Mis palabras y acciones pueden dignificar o herir | 25 min | Elección + `response` | Reconoce el impacto de la burla y propone una respuesta respetuosa y segura. |
| 4 | Mi compromiso con la dignidad | 20 min | `action`, `obstacle`, `evidence` (+ `followUp` opcional) | Compromiso concreto para 24–48 h, obstáculo con estrategia y evidencia observable. |
| 5 | Acciones cotidianas de respeto | 25 min | Elección + `habits` (2–3) + `when`, `tracking` | Identifica hábitos que protegen la dignidad y planea su práctica y seguimiento de 3 días. |
| 6 | La dignidad también se cuida en entornos digitales (**nueva**) | 30 min | 2 elecciones + `protocol` (≥3 acciones seguras) + `beforeSharing` | Decide ante el caso del chat y selecciona solo acciones seguras. |
| 7 | El precio es… | 40 min | `openedAt` (indicador) + elección + `r2`, `r3` (`r1` opcional) | Reflexión respondida en Éthykos. Abrir o terminar el juego **no** completa la actividad. |
| 8 | Lo que estoy aprendiendo: dignidad en acción | 25 min | `before`, `now`, `change`, `exclusion`, `evidence` | Reflexión de cierre completa y compromiso observable. No se califica la confesión ni se exige respuesta religiosa. |

## Reglas de privacidad aplicadas

- Todos los casos son ficticios («Andrés» en la actividad 6).
- Los campos abiertos recuerdan no escribir nombres de compañeros ni detalles íntimos.
- La actividad 6 no pide capturas, perfiles ni experiencias propias, e indica acudir a un adulto de confianza.

## Pendientes conocidos

- El progreso y las respuestas siguen guardándose solo en el navegador (`localStorage`, clave `ethykosNextDemo`). El docente aún no puede verlos.
- La actividad 7 enlaza a `sesion2-precio-es.html` (prototipo dentro de este repositorio). Cuando exista la URL pública del juego independiente (`chrisayuron/elprecioes`), cambiar `href` en `lessonData.priceGame`. (S)
- `sesion2-precio-es.html` todavía contiene su propia reflexión; según el Documento Maestro (§15.2) esa reflexión debe vivir solo en Éthykos.
- Por compatibilidad, si el navegador tiene `ethykosPriceSessionDone=true` (reflexión hecha en el prototipo), la actividad 7 se marca como completada.
