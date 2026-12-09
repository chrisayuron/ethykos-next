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
| 3 | Discernir | **Evaluación 1:** caso de María | Mixta | Sí | 4 respuestas (≥25 caracteres). El docente califica 30/40/30. |
| 3 | Reflexionar | Mis palabras y acciones pueden dignificar o herir | Plataforma | No | Elección + respuesta respetuosa escrita. |
| 4 | Aplicar | Mini-cartel | Clase (práctica) | No | Solo indicaciones; la evidencia va al cuaderno o se entrega al docente. Sin campos de respuesta. |
| 4 | Aplicar | Mi compromiso con la dignidad (48 h) | Plataforma | No | Acción, obstáculo y evidencia. |
| 5 | Comprender | **Evaluación 2:** prueba de 12 preguntas | Plataforma | Sí | Las 12 respondidas. Nota = % de aciertos en escala 0–5 (`scoreCorrect`, `scoreTotal`, `grade05`). Reemplaza o acompaña al Kahoot. (S) |
| 5 | Practicar | Acciones cotidianas de respeto | Plataforma | No | 2–3 hábitos seguros + plan. |
| 6 | Aplicar | Teatro relámpago sin palabras | Clase (práctica) | No | Solo indicaciones; actividad práctica. Sin campos de respuesta. |
| 6 | Transferir | La dignidad en entornos digitales | Plataforma | No | Decisión + protocolo con ≥3 acciones seguras. |
| 7 | Aplicar | **Evaluación 3:** cómic | Clase | Sí | Consigna y rúbrica; el cómic se entrega al docente (40/30/30). Sin campos de respuesta. |
| 7 | Aplicar | **Evaluación 4:** revisión de cuaderno | Clase | Sí | Lista de chequeo de 5 puntos. El docente califica 60/20/20. |
| 7 | Conectar | El precio es… (complementaria, juego externo) | Mixta | No | Opcional. Reflexión en Éthykos; abrir el juego no la completa. |
| 8 | Reflexionar | Autoevaluación actitudinal | Plataforma | 10 % | 5 aspectos del formato de autoevaluación de Ética (respeto por la clase, trabajo autónomo, participación, uso del material, seguimiento de instrucciones), calificados de 1 a 20 (`selfScores20`), y 5 preguntas abiertas (2 obligatorias). Al terminar se muestran fortalezas (≥18) y oportunidades de mejora (≤14). No se hace heteroevaluación. |
| 8 | Reflexionar | Lo que estoy aprendiendo: dignidad en acción | Plataforma | No | 5 preguntas de cierre. |

## Cómo funciona la finalización

| Tipo de paso | Condición para avanzar |
|---|---|
| `intro` | Ninguna. |
| `link` | Ninguna. Abrir el enlace registra `openedAt` solo como indicador. |
| `question` | Elegir una respuesta (no se exige acertar; en la prueba sí cuenta para la nota). |
| `write` | Al menos `minChars` caracteres. (S) |
| `pick` | Entre `min` y `max` opciones y ninguna que vulnere la dignidad. |
| `form` | Campos obligatorios con `minChars`; `maxWords` cuando aplica. (S) |
| `clase` | Indicaciones de una actividad práctica o de experiencia, con el recuadro de evidencia (cuaderno o entrega). No lleva campos de respuesta; se completa al leerla. |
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
