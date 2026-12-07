# Dashboard de Resultados del Test de Aprendizaje - FACSECYD (2S 2026)

Sitio estático (GitHub Pages) con los resultados agregados de los Test de Aprendizaje 1 y 2 de las seis carreras de la FACSECYD en proceso de acreditación ACBSP.

- `index.html`: estructura (appbar, barra lateral, footer) del diseño estándar de los dashboards académicos de la DIPA.
- `css/tablero.css`: hoja estándar (sin cambios). `css/ta.css`: piezas propias del Test de Aprendizaje.
- `js/app.js`: vistas (general, por carrera, competencias y metas, calidad del instrumento, condiciones de aplicación, metodología).
- `data/ta-data.js`: datos agregados; se regeneran con `py scripts\facultad_datos.py` y `py scripts\exportar_dashboard.py` (carpeta Test_Aprendizaje).

Contiene solo agregados por carrera, competencia e ítem: no contiene nombres, cédulas ni respuestas individuales.
La URL admite enlaces directos, por ejemplo `#vista=carrera&car=CONTA&test=TA2`.
