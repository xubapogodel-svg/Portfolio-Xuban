# Portfolio de Xuban Goñi

Portfolio estático en castellano, euskera e inglés, publicado con GitHub Pages. No requiere dependencias de terceros ni cambios en el alojamiento.

## Fuentes de contenido

- `.github/portfolio/catalog.json`: orden, identificador estable, categoría, destacado y tarjetas de cada proyecto en los tres idiomas. Es la fuente de verdad de la galería.
- `.github/portfolio/home.es.html`, `home.eu.html`, `home.en.html`: plantillas de las portadas (incluyen cabecera, metadatos y secciones generales).
- `proyectos/<slug>.html`, `eu/proyectos/<slug>.html`, `en/proyectos/<slug>.html`: contenido específico de cada caso. Se conservan las galerías, demos y composición individual; el generador sincroniza numeración, navegación anterior/siguiente y URLs de casos copiados.
- `css/`, `js/` y `assets/`: estilos, interacciones y recursos compartidos.
- `sitemap.xml` y los tres `index.html`: archivos generados, no editar directamente.

## Actualizar el portfolio

Requiere Node.js 20 o posterior. Desde la raíz:

```sh
node .github/portfolio/build.cjs --write
node .github/portfolio/build.cjs --check
node .github/portfolio/test-demos.cjs
node .github/portfolio/test-seo.cjs
```

Para cambiar orden o destacar un proyecto, editar únicamente el catálogo y ejecutar los comandos. Para modificar una portada, editar su plantilla. Para añadir un proyecto, añadir una entrada completa al catálogo con las tres traducciones y crear las tres fichas a partir de una existente, adaptando textos, título, descripción, datos estructurados y evidencias. Mantener el slug de los proyectos ya publicados. El generador actualiza la galería, los contadores, la numeración, los enlaces entre casos y el sitemap. Revisar también el texto editorial sobre evidencias cuando cambie la selección.

Las comprobaciones revisan archivos generados, traducciones de tarjetas, URLs canónicas, referencias hreflang, enlaces y anclas internos, y cálculos de las demos. No sustituyen pruebas visuales, revisión lingüística, auditoría de privacidad ni comprobación de enlaces externos. GitHub Actions ejecuta estas comprobaciones en cada push a main y pull request. El flujo de publicación de Pages permanece sin cambios: para impedir que una versión defectuosa se publique, comprobar los resultados antes de fusionar cambios; esta acción no bloquea por sí sola el despliegue directo de main.

No publicar datos reales, secretos ni documentos sin anonimizar. Las evidencias deben identificar si son originales, reconstrucciones o datos ficticios.

## Idioma de los enlaces a proyectos externos

En cada ficha, abrir la versión correspondiente al idioma de la ficha cuando el proyecto de destino ofrezca una ruta o parámetro de idioma comprobado. Si no está disponible, elegir castellano si existe; en otro caso, conservar el idioma predeterminado del proyecto. No inventar rutas ni parámetros de localización. Mantener el destino funcional (página de inicio, configurador o demo) y los parámetros necesarios. Revisar los enlaces al añadir proyectos o nuevas traducciones.

VELARIS utiliza `?lang=es` para castellano, `?lang=it` para italiano y la URL sin parámetro para inglés (idioma predeterminado). La ficha en euskera enlaza a castellano porque VELARIS no admite euskera. Los enlaces a Meridian y Vida Organizada conservan su destino actual mientras no se verifique una ruta de idioma compatible.

## SEO y vistas previas

Las tres portadas comparten la identidad estable de Xuban Goñi y los perfiles profesionales públicos. Las descripciones no incluyen un contador de proyectos; las cifras de la galería sí se generan desde el catálogo. Las imágenes de metadatos de la portada muestran proyectos publicados (Meridian es una demo ficticia; Norte Club es una captura de prueba anonimizada). Las vistas sociales están localizadas, y cada ficha dispone de su propia imagen representativa. Los recursos de `assets/seo/` no se cargan como contenido visible de las páginas. Mantener `primaryImageOfPage`, Open Graph, Twitter y las dimensiones sincronizadas al actualizar imágenes. La elección final de nombre, favicon, fragmento e imagen de Google es automática; no se puede fijar el nombre del sitio de forma independiente para una subcarpeta de GitHub Pages.
