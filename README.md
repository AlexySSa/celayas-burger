# CELAYAS BURGER

Sitio informativo y adaptable de CELAYAS BURGER, en Lolotique, San Miguel. Proyecto final de Diseño Web Adaptable de la Universidad de Oriente, ciclo 02-2026.

[Abrir el sitio público en Vercel](https://celayas-burger.vercel.app/)

## Ejecutar el sitio

Abre `dist/index.html` en tu navegador. El menú funciona en cualquier navegador moderno con JavaScript habilitado. El proyecto usa HTML, CSS y JavaScript sin dependencias de ejecución.

Para probarlo por HTTP y ejecutar Lighthouse, abre una terminal en esta carpeta y ejecuta:

```bash
python -m http.server 8080 --directory dist
```

Abre [http://localhost:8080/](http://localhost:8080/). En Windows puedes usar `py` si tu instalación de Python lo requiere.

## Archivos y criterios de la rúbrica

| Criterio | Qué mostrar |
| --- | --- |
| HTML semántico | `dist/index.html` contiene `header`, `nav`, `main`, cuatro `section` y `footer`. El catálogo genera un `article` por producto. |
| CSS adaptable | `dist/css/estilos.css` usa Grid en la portada y el catálogo. La cuadrícula pasa de una a dos y luego tres columnas. Flexbox organiza la cabecera, las fichas y los botones de filtros. El CSS parte de los estilos para móvil. |
| JavaScript y DOM | `dist/js/menu.js` declara el arreglo `productos` y el objeto `etiquetas`. `renderizarMenu()` combina la categoría con la búsqueda, recorre los resultados con `for...of` y escribe las fichas con `innerHTML`. |
| Imágenes | `dist/img/` contiene WebP. La portada usa `srcset` y `sizes` para elegir su tamaño. Las fichas incluyen `loading="lazy"` y dimensiones explícitas. |
| Accesibilidad | Los enlaces y filtros admiten teclado. El filtro activo usa `aria-pressed` y el contador anuncia los resultados. Las fotos incluyen texto alternativo. |

## Resultados de Lighthouse

Pruebas locales del 29 de noviembre de 2026 con Lighthouse 13.6.0. La rúbrica exige un mínimo de 90 en Performance.

| Perfil | Performance | Accesibilidad | Informe |
| --- | ---: | ---: | --- |
| Móvil | 98 | 100 | [Lighthouse móvil](evidencia/lighthouse-movil.html) |
| Escritorio | 100 | 100 | [Lighthouse escritorio](evidencia/lighthouse-escritorio.html) |

Para repetir la prueba, abre el sitio por HTTP en Chrome, ve a DevTools, selecciona Lighthouse y genera un informe con la categoría Performance. Los valores pueden cambiar según la conexión, el equipo y el entorno.

## Actualizar el contenido

- Edita el arreglo `productos` en `dist/js/menu.js` para actualizar el menú. Guarda cada precio como un número en dólares. Conserva las categorías disponibles o añade una en `etiquetas` y su botón en `dist/index.html`. Usa texto plano en los datos, ya que el renderizado requiere `innerHTML`.
- Guarda fotos en `dist/img/` en formato WebP. Si cambias el tamaño de las fotos del catálogo, ajusta las dimensiones de las imágenes en `renderizarMenu()`.
- En `dist/index.html`, actualiza los horarios, el canal de consultas y el enlace de Maps con los datos que confirme el propietario. La referencia de ubicación, el horario y el correo son datos de muestra. El enlace de Maps muestra la zona de Lolotique. Los productos, precios en USD y fotografías son ilustrativos.
- Las fuentes locales son Barlow Condensed y DM Sans. Sus licencias OFL están en `dist/css/fuentes/`.

## Guion para la defensa

Jhoscar Manuel Ochoa Nuñez presenta durante 10 minutos y responde preguntas durante los 5 minutos restantes.

| Minutos | Demostración |
| --- | --- |
| 0–2 | Presentar el sitio y mostrar el HTML semántico en `dist/index.html`. |
| 2–4 | Probar 390, 768 y 1366 px. Mostrar CSS Grid y Flexbox. |
| 4–6 | Mostrar `productos`, el campo `precio`, `for...of` e `innerHTML` en `dist/js/menu.js`. |
| 6–8 | Filtrar Bebidas, ordenar por precio y buscar LIMÓN. Probar una consulta sin coincidencias y restablecer filtros. |
| 8–10 | Mostrar WebP, carga diferida, dimensiones de imágenes y Lighthouse. |
| 10–15 | Responder las preguntas del docente. |

La rúbrica pide participación de todos los integrantes. El equipo debe confirmar con el docente si autoriza la exposición individual.

### Preguntas que conviene practicar

- **¿Dónde se usa Grid y dónde Flexbox?** Grid define columnas de la portada y del catálogo. Flexbox alinea elementos dentro de la navegación, los filtros y las fichas.
- **¿Qué pasa al combinar una categoría con una búsqueda?** La ficha se muestra cuando su categoría coincide y su contenido incluye el texto buscado. La búsqueda ignora tildes y mayúsculas.
- **¿Qué modifica `innerHTML`?** Reemplaza el contenido del catálogo con los `article` generados a partir del arreglo.
- **¿Por qué la portada no carga de forma diferida?** Es visible al entrar y puede determinar la métrica LCP. Las fichas del menú aparecen más abajo y se cargan de forma diferida.
- **¿Por qué incluir `width` y `height`?** Permiten reservar espacio para la imagen y reducen los saltos al cargar.
