# CELAYAS BURGER

Sitio para consultar el menú de una hamburguesería de Lolotique, San Miguel. Lo hicimos para la clase de Diseño Web Adaptable de la UNIVO.

[Ver el sitio](https://celayas-burger.vercel.app/)

## Cómo usarlo

Abre `dist/index.html` en el navegador. En el menú puedes buscar un producto, elegir una categoría y ordenar por precio. Los precios y los datos de contacto son de muestra.

Si quieres abrirlo con un servidor local, ejecuta esto desde la carpeta del proyecto y entra a [localhost:8080](http://localhost:8080/).

```bash
python -m http.server 8080 --directory dist
```

## Cómo se hizo

Usamos [HTML](dist/index.html) para la estructura y [CSS](dist/css/estilos.css) con Grid y Flexbox para adaptar la página a distintos tamaños de pantalla. Los productos y sus precios están en un arreglo de [JavaScript](dist/js/menu.js). Con esos datos se muestran las tarjetas y se actualiza el menú cuando cambian los filtros.
