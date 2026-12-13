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
```

Para cambiar orden o destacar un proyecto, editar únicamente el catálogo y ejecutar los comandos. Para modificar una portada, editar su plantilla. Para añadir un proyecto, añadir una entrada completa al catálogo con las tres traducciones y crear las tres fichas a partir de una existente, adaptando textos, título, descripción, datos estructurados y evidencias. Mantener el slug de los proyectos ya publicados. El generador actualiza la galería, los contadores, la numeración, los enlaces entre casos y el sitemap. Revisar también el texto editorial sobre evidencias cuando cambie la selección.

Las comprobaciones revisan archivos generados, traducciones de tarjetas, URLs canónicas, referencias hreflang, enlaces y anclas internos, y cálculos de las demos. No sustituyen pruebas visuales, revisión lingüística, auditoría de privacidad ni comprobación de enlaces externos. GitHub Actions ejecuta estas comprobaciones en cada push a main y pull request. El flujo de publicación de Pages permanece sin cambios: para impedir que una versión defectuosa se publique, comprobar los resultados antes de fusionar cambios; esta acción no bloquea por sí sola el despliegue directo de main.

No publicar datos reales, secretos ni documentos sin anonimizar. Las evidencias deben identificar si son originales, reconstrucciones o datos ficticios.
