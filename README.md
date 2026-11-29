# CELAYAS BURGER

Sitio informativo y adaptable de CELAYAS BURGER, en Lolotique, San Miguel. Proyecto final de Diseño Web Adaptable de la Universidad de Oriente, ciclo 02-2026.

[Abrir el sitio público](https://hamburguesa-celaya.alexy12345.chatgpt.site)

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

- Edita el arreglo `productos` en `dist/js/menu.js` para actualizar el menú. Conserva las categorías disponibles o añade una en `etiquetas` y su botón en `dist/index.html`. Usa texto plano en los datos, ya que el renderizado requiere `innerHTML`.
- Guarda fotos en `dist/img/` en formato WebP. Si cambias el tamaño de las fotos del catálogo, ajusta las dimensiones de las imágenes en `renderizarMenu()`.
- En `dist/index.html`, actualiza los horarios, el canal de consultas y el enlace de Maps con los datos que confirme el propietario. La referencia de ubicación, el horario y el correo son datos de muestra. El enlace de Maps muestra la zona de Lolotique. El catálogo y las fotografías son ilustrativos.
- Las fuentes locales son Barlow Condensed y DM Sans. Sus licencias OFL están en `dist/css/fuentes/`.

## Guion para la defensa

| Minuto | Integrante | Demostración |
| --- | --- | --- |
| 0–2 | Alexy Ariel Sánchez Suriano | Abrir la portada, explicar el objetivo y recorrer Inicio, Menú, Nosotros y Contacto. Mostrar los elementos semánticos en el HTML. |
| 2–4 | Marlon Enrique Quevedo Argueta | Cambiar de móvil a tableta y escritorio en DevTools. Mostrar las reglas de Grid del catálogo y el Flexbox de la navegación. |
| 4–6 | Diego Armando Molina Fernández | Abrir `menu.js`. Identificar las propiedades de un objeto de `productos` y seguir el ciclo `for...of` hasta la asignación a `innerHTML`. |
| 6–8 | Jhoscar Manuel Ochoa Nuñez | Elegir Bebidas y buscar `limon`. Probar una consulta sin coincidencias y restablecer los filtros. Mostrar cómo se actualizan el contador y el estado activo. |
| 8–10 | Carlos Manuel Rodríguez Hernández | Mostrar Lighthouse, revisar un WebP y sus dimensiones en DevTools y abrir el README en el repositorio. |
| 10–15 | Todo el equipo | Responder las preguntas del docente. |

### Preguntas que conviene practicar

- **¿Dónde se usa Grid y dónde Flexbox?** Grid define columnas de la portada y del catálogo. Flexbox alinea elementos dentro de la navegación, los filtros y las fichas.
- **¿Qué pasa al combinar una categoría con una búsqueda?** La ficha se muestra cuando su categoría coincide y su contenido incluye el texto buscado. La búsqueda ignora tildes y mayúsculas.
- **¿Qué modifica `innerHTML`?** Reemplaza el contenido del catálogo con los `article` generados a partir del arreglo.
- **¿Por qué la portada no carga de forma diferida?** Es visible al entrar y puede determinar la métrica LCP. Las fichas del menú aparecen más abajo y se cargan de forma diferida.
- **¿Por qué incluir `width` y `height`?** Permiten reservar espacio para la imagen y reducen los saltos al cargar.
