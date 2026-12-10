# Unidad 1 · Grado 6.º · Dignidad — actividades y criterios de finalización

Fuente: Documento Maestro (§6.4, §8.4, §8.5) y documento «Resumen y Unidad 1 Dignidad» (§7, §8).
Implementación: `estudiante.html` (arreglos `activities` y `lessonData`).

> **Supuestos marcados con (S):** son decisiones tomadas para poder implementar y deben validarse con el docente.

## Estructura: 8 semanas (versión de prueba)

Fuente de la secuencia: «Plan de actividades por curso y periodo — Ética 2026» (grado 6.º, periodo 1) y Plan de Área de Ética y Valores 2027 (6.º, periodo I: Génesis 1:26–27, logros 1–4).
La unidad dura 8 semanas; cada semana agrupa 1 o más actividades (`weeks` y `activity.week` en `estudiante.html`).
Una semana se completa cuando están completas todas sus actividades **obligatorias**. Las actividades `optional` no bloquean el avance.

Lugar: **Clase** = se hace en el salón y el estudiante confirma y registra aquí; **Plataforma** = se hace en Éthykos; **Mixta** = ambas.

| Semana | Momento | Actividad | Lugar | Nota | Criterio de finalización en la app |
|---|---|---|---|---|---|
| 1 | Conectar | Autoevaluación inicial (diagnóstico) | Plataforma | No | Preguntas 1, 3 y 4 respondidas; la 2 (experiencia personal) es opcional. (S) |
| 1 | Comprender | ¿Qué es la dignidad? (lectura PDF) | Plataforma | No | Pregunta respondida + explicación con sus palabras (≥30 caracteres). |
| 2 | Comprender | Juego de memoria por turnos (1–5 jugadores en un mismo dispositivo), en página independiente `juegos/memoria-dignidad/` | Plataforma | No | Terminar el juego en cualquier nivel (8, 12 o 18 parejas, tomadas al azar de 20); el juego avisa a la actividad con `postMessage` (respaldo: `localStorage` `ethykosMemoriaDignidad`) y se guardan `memoryDone`, `memoryPairs`, `memoryMoves`, `memoryScores`. O marcar que se jugó con tarjetas físicas. Luego elegir las 4 situaciones que respetan la dignidad. |
| 2 | Discernir | ¿Qué decisión tomarías? | Plataforma | No | 2 elecciones + razón escrita. |
| 3 | Discernir | **Evaluación 1:** caso de María | Clase (cuaderno) | Sí | El caso y las 4 preguntas se muestran en la app; se responden en el cuaderno. Casilla «Respondí las 4 preguntas en mi cuaderno». El docente califica 30/40/30. |
| 3 | Reflexionar | Mis palabras y acciones pueden dignificar o herir | Plataforma | No | Semáforo de frases (4 críticas respetuosas de 8), pregunta (con reintento) y respuesta respetuosa escrita. |
| 4 | Aplicar | Mini-cartel | Clase (práctica) | No | Indicaciones + casilla «Hice mi mini-cartel en clase». Evidencia en el cuaderno o entregada. |
| 5 | Aplicar | **Evaluación 2:** compongo por la dignidad (cuento, poema, canción o acróstico) | Clase (cuaderno) | Sí | Indicaciones y rúbrica (40/30/30) + casilla. La composición va al cuaderno. |
| 5 | Repaso | Prueba de 12 preguntas | Plataforma | No (complementaria, opcional) | Un solo intento por pregunta; muestra aciertos. |
| 5 | Practicar | Acciones cotidianas de respeto | Plataforma | No (complementaria, opcional) | 2–3 hábitos seguros + plan. |
| 6 | Aplicar | Teatro relámpago sin palabras (8 situaciones) | Clase (práctica) | No | Indicaciones + casilla. Sorteo para proyectar: `juegos/teatro-sorteo/`. |
| 6 | Transferir | La dignidad en entornos digitales | Plataforma | No | Decisión (con reintento) + protocolo con ≥3 acciones seguras. |
| 7 | Aplicar | **Evaluación 3:** cómic | Clase | Sí | Consigna, ejemplo de guion y rúbrica (40/30/30) + casilla «Hice mi cómic y lo entregué». |
| 7 | Conectar | El precio es… (complementaria, juego externo) | Mixta | No | Opcional. Reflexión en Éthykos; abrir el juego no la completa. |
| 8 | Reflexionar | Autoevaluación actitudinal | Plataforma | 10 % | 5 aspectos de 1 a 20 (`selfScores20`) y 5 preguntas abiertas (2 obligatorias). Fortalezas (≥18) y oportunidades (≤14). No se hace heteroevaluación. |
| 8 | Reflexionar | Lo que estoy aprendiendo: dignidad en acción | Plataforma | No | 5 preguntas de cierre; la primera muestra lo que el estudiante escribió en la semana 1 (`recall`). |

La revisión de cuaderno (antes Evaluación 4) no está en la plataforma: Ronald la califica en la plataforma oficial del colegio.

## Cómo funciona la finalización

| Tipo de paso | Condición para avanzar |
|---|---|
| `intro` | Ninguna. |
| `link` | Ninguna. Abrir el enlace registra `openedAt` solo como indicador. |
| `question` | Acertar. Una respuesta incorrecta muestra la explicación y permite intentar de nuevo. En la prueba (`scored`) hay un solo intento. |
| `write` | Al menos `minChars` caracteres. (S) |
| `pick` | Entre `min` y `max` opciones y ninguna que vulnere la dignidad. |
| `form` | Campos obligatorios con `minChars`; `maxWords` cuando aplica. (S) |
| `clase` | Indicaciones de una actividad de clase con el recuadro de evidencia (cuaderno o entrega). No lleva campos de respuesta; se completa con la casilla `confirm` («lo hice en clase»). Puede llevar `link` (p. ej., el sorteo del teatro). |
| `scale` | Todos los aspectos calificados con un entero de 1 a `max` (5 por defecto; 20 en la autoevaluación). |
| `memory` | Abre el juego independiente (`href`); se completa cuando llega el resultado del juego o con la casilla de juego con tarjetas físicas. |

En los pasos `write` y `form` se muestra el recuadro «En tu cuaderno»: fecha, tema y nombre de la actividad, para copiar las respuestas y presentarlas al profesor.

Los mínimos de caracteres solo evitan respuestas vacías; la valoración la hace el docente.

## Reglas de privacidad aplicadas

- Todos los casos son ficticios («Andrés» en la actividad 6).
- Los campos abiertos recuerdan no escribir nombres de compañeros ni detalles íntimos.
- La actividad 6 no pide capturas, perfiles ni experiencias propias, e indica acudir a un adulto de confianza.

## Pendientes conocidos

- El progreso y las respuestas siguen guardándose solo en el navegador (`localStorage`, clave `ethykosNextDemo`). El docente aún no puede verlos.
- La actividad 7 enlaza a `sesion2-precio-es.html` (prototipo dentro de este repositorio). Cuando exista la URL pública del juego independiente (`chrisayuron/elprecioes`), cambiar `href` en `lessonData.priceGame`. (S)
- `sesion2-precio-es.html` todavía contiene su propia reflexión; según el Documento Maestro (§15.2) esa reflexión debe vivir solo en Éthykos.
- Por compatibilidad, si el navegador tiene `ethykosPriceSessionDone=true` (reflexión hecha en el prototipo), la actividad 7 se marca como completada.
