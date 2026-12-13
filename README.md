# Dashboard de Resultados del Test de Aprendizaje - FACSECYD - UNEMI

Tablero de resultados de los Test de Aprendizaje 1 y 2 de la Facultad de Ciencias
Sociales, Educación Comercial y Derecho, periodos académicos 2S 2026 y 1S 2026 (primera
aplicación): seis carreras
en proceso de acreditación ACBSP, en modalidad presencial y en línea.

**Ver el dashboard:** https://dipa-unemi.github.io/test_aprendizaje_FACSECYD/

## Qué muestra

| Vista | Qué responde |
|---|---|
| Vista general | Los indicadores principales de la facultad de un vistazo: estudiantes evaluados, cobertura, promedio global por carrera, distribución por nivel de desempeño y competencias que alcanzan la meta |
| 1. Resultados por carrera | Evaluados, cobertura, promedio global, distribución por nivel, estadísticos del resultado global y logro de cada competencia con su dictamen |
| 2. Competencias y metas | Qué competencias tienen alerta académica (menos del 70 % de estudiantes en Satisfactorio o Sobresaliente) y cómo se relacionan las competencias genéricas con las específicas |
| 3. Calidad del instrumento | Consistencia interna (KR-20) y, para cada ítem, su dificultad, su discriminación y los distractores por revisar |
| 4. Condiciones de aplicación | Fechas y sesiones reales de aplicación, intentos permitidos, duración y preguntas sin responder |
| 5. Comparación con el 1S 2026 | Cómo cambiaron los resultados respecto de la primera aplicación (abril-agosto 2026): promedio global, estudiantes en Satisfactorio o Sobresaliente, competencias en la meta, efecto techo, consistencia interna y aciertos de los ítems repetidos frente a los nuevos |
| Metodología | Escala de niveles de desempeño, indicadores y criterios de procesamiento |

Cada vista presenta los indicadores con su resultado, los gráficos y una tabla de
resultados del test elegido.

## Cómo se usa

- **Filtros superiores:** carrera, test y periodo. Sin elegir carrera se ve toda la
  facultad. El test cambia entre el TA1 (estudiantes de cuarto nivel) y el TA2
  (estudiantes de séptimo nivel). El periodo cambia entre el 2S 2026 y el 1S 2026
  (primera aplicación): al elegir el 1S 2026, todas las vistas muestran sus resultados.
- **Filtro cruzado:** al pulsar una carrera en un gráfico o en una tabla, todo el
  tablero pasa a esa carrera.
- Al pasar el cursor sobre una barra, un punto o una competencia se ve su valor y su
  enunciado. El ícono **i** de cada indicador explica qué mide y de dónde sale.
- La dirección del navegador guarda la vista, la carrera, el test y el periodo, de modo que un
  enlace abre el tablero en ese mismo punto.

El periodo 1S 2026 se presenta con la metodología de sus informes: el % global de
cada estudiante promedia todas sus competencias (específicas y transversales) y la
cobertura se calcula sobre los matriculados en el aula virtual del test. La calidad de
los ítems (KR-20, discriminación, distractores) y las sesiones se calcularon para el
tablero desde la base de datos de esa aplicación.

En la comparación con el 1S 2026 (vista 5), en cambio, los indicadores de la primera aplicación se
recalcularon desde su base de datos con los mismos criterios del tablero. Las
cohortes y parte de los ítems cambiaron, por lo que las diferencias describen el
resultado de cada cohorte con su test y no son, por sí solas, progreso formativo.

Cada carrera evaluó sus propias competencias con su propio banco de ítems: las
carreras se comparan solo en sus indicadores globales y en el cumplimiento de sus
metas, no competencia por competencia.

Los datos son agregados por carrera, competencia e ítem: el tablero no contiene
información de personas (nombres, cédulas ni respuestas individuales). La
agregación se aplica al generar los archivos `data/ta-data.js` (2S 2026) y
`data/ta-data-1s.js` (1S 2026), no solo en la
pantalla.
