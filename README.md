# Velhtra

Sitio web de Velhtra: automatizaciones y software a medida para PyMEs.

Sitio estático, sin build: HTML, CSS y JavaScript plano. Three.js (r128) y las fuentes se cargan desde CDN.

## Estructura

```
index.html                    Página principal (la solución estrella, las 3 destacadas + links a /soluciones)
soluciones/index.html         Catálogo con filtro por rubro (GENERADO)
soluciones/<rubro>/index.html Una página por rubro: clínicas, estudios contables, inmobiliarias, gimnasios (GENERADO)
content/soluciones.json       Fuente única de los textos del catálogo y los rubros, en ES y EN
scripts/build_solutions.py    Genera las páginas de /soluciones, js/solutions-i18n.js y sitemap.xml
css/styles.css                Estilos (tokens de color en :root)
js/i18n.js                    Textos generales en español e inglés (selector ES / EN, también con ?lang=en)
js/solutions-i18n.js          Textos de soluciones y rubros (GENERADO)
js/modal.js                   Markup del formulario "Agendá una demo", compartido por todas las páginas
js/form.js                    Formulario: validación, envío y precarga de la solución elegida
js/page.js                    Común a todas las páginas: header, menú mobile, spotlight, revelado y filtro
js/main.js                    Solo la home: máquina de escribir, marquee, video, pasos y partículas 3D
assets/                       Logo (SVG y JPG original) y favicon
assets/tech.svg               Logos de la sección "Tecnologías" de la home (de Simple Icons)
assets/video/                 Video explicativo (MP4 optimizado para web) y su portada
```

## Soluciones y rubros

Los textos del catálogo y de las páginas por rubro se editan en `content/soluciones.json` y después se regeneran las páginas:

```bash
python3 scripts/build_solutions.py
```

El deploy sigue sin build: los archivos generados se suben tal cual. Para sumar una solución o un rubro, agregalo al JSON (en los dos idiomas) y volvé a correr el script.

Cada solución tiene una categoría (`cat`: atencion, crm, documentos, reportes o medida), que define en qué grupo del catálogo aparece y su filtro por tipo.
Para el filtro por rubro cuenta el paquete de cada rubro (`industries[].solutions`, que se muestra completo en su página) más los rubros extra que declare la solución en `industries`; esos extra aparecen en la sección "Más soluciones para tu rubro". `"all": true` la muestra en todos los rubros.
`"star": true` la muestra como solución estrella, a todo el ancho y arriba del catálogo.
Las tarjetas de la home (la estrella y las 3 destacadas) están escritas a mano en `index.html`, pero toman el texto de las mismas claves (`sol.<id>.*`).

## Verlo localmente

Levantá un servidor (las páginas de `/soluciones` usan URLs de carpeta, que no funcionan abriendo el archivo directo):

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Video explicativo

El video de la sección "Mirá cómo funciona" se genera con Remotion en un proyecto aparte (`../velhtra-video`).
Para actualizarlo, renderizá ahí, copiá el MP4 a `assets/video/` y subí el `?v=` del `<source>` en `index.html`.

## Textos e idiomas

Los textos generales están en `js/i18n.js`, y los de soluciones y rubros en `content/soluciones.json`. Cada elemento traducible tiene `data-i18n="clave"` en el HTML; para agregar o cambiar un texto, editá la clave en los dos idiomas.

## Pendiente

- Reemplazar las métricas de ejemplo por datos reales y sumar testimonios reales, aprobados por cada cliente.
- Sumar precios "desde" a cada solución cuando estén definidos.
- Número de WhatsApp de demo para el botón "Probalo en WhatsApp".
- Links reales de redes sociales en el footer.
