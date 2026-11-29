// Cambia este arreglo para actualizar el menú. Las fichas usan datos locales del proyecto.
const productos = [
  {
    nombre: 'La Clásica',
    precio: 4.50,
    categoria: 'hamburguesas',
    descripcion: 'Carne de res, queso, lechuga y tomate en pan de ajonjolí.',
    imagen: 'clasica.webp',
    alt: 'Hamburguesa con carne de res, queso, lechuga y tomate',
  },
  {
    nombre: 'Doble Celaya',
    precio: 6.75,
    categoria: 'hamburguesas',
    descripcion: 'Dos tortas de res, doble cheddar, pepinillos y salsa de la casa.',
    imagen: 'doble.webp',
    alt: 'Hamburguesa con dos tortas de carne, cheddar y pepinillos',
  },
  {
    nombre: 'Pollo Crujiente',
    precio: 5.25,
    categoria: 'hamburguesas',
    descripcion: 'Pollo empanizado, lechuga fresca y mayonesa.',
    imagen: 'pollo.webp',
    alt: 'Hamburguesa de pollo empanizado con lechuga',
  },
  {
    nombre: 'BBQ con Tocino',
    precio: 6.25,
    categoria: 'hamburguesas',
    descripcion: 'Carne de res, tocino crujiente, cheddar y salsa barbacoa ahumada.',
    imagen: 'bbq-tocino.webp',
    alt: 'Hamburguesa de res con tocino, cheddar y salsa BBQ',
  },
  {
    nombre: 'Jalapeño Picante',
    precio: 5.75,
    categoria: 'hamburguesas',
    descripcion: 'Carne de res, cheddar, jalapeños en rodajas y mayonesa picante.',
    imagen: 'jalapeno.webp',
    alt: 'Hamburguesa con cheddar y rodajas de jalapeño',
  },
  {
    nombre: 'Combo Clásico',
    precio: 7.25,
    categoria: 'combos',
    descripcion: 'La Clásica con papas fritas y una cola fría.',
    imagen: 'combo-clasico.webp',
    alt: 'Hamburguesa clásica con papas fritas y cola',
  },
  {
    nombre: 'Combo Crujiente',
    precio: 8.25,
    categoria: 'combos',
    descripcion: 'Pollo Crujiente con papas fritas y una limonada.',
    imagen: 'combo-crujiente.webp',
    alt: 'Hamburguesa de pollo crujiente con papas fritas y limonada',
  },
  {
    nombre: 'Combo para Dos',
    precio: 13.50,
    categoria: 'combos',
    descripcion: 'Dos hamburguesas clásicas, una porción de papas y dos bebidas.',
    imagen: 'combo.webp',
    alt: 'Dos hamburguesas con papas fritas y dos bebidas',
  },
  {
    nombre: 'Papas Fritas',
    precio: 2.25,
    categoria: 'acompanamientos',
    descripcion: 'Papas doradas con una porción de salsa para acompañar.',
    imagen: 'papas.webp',
    alt: 'Papas fritas doradas con una porción de salsa',
  },
  {
    nombre: 'Aros de Cebolla',
    precio: 2.95,
    categoria: 'acompanamientos',
    descripcion: 'Aros de cebolla empanizados con salsa de la casa.',
    imagen: 'aros-cebolla.webp',
    alt: 'Aros de cebolla dorados con una porción de salsa',
  },
  {
    nombre: 'Limonada',
    precio: 1.75,
    categoria: 'bebidas',
    descripcion: 'Bebida de limón servida con hielo.',
    imagen: 'limonada.webp',
    alt: 'Vaso de limonada con hielo y rodajas de limón',
  },
  {
    nombre: 'Cola con Hielo',
    precio: 1.50,
    categoria: 'bebidas',
    descripcion: 'Refresco de cola servido bien frío.',
    imagen: 'cola.webp',
    alt: 'Vaso de refresco de cola con hielo',
  },
];

const etiquetas = {
  hamburguesas: 'Hamburguesa',
  combos: 'Combo',
  acompanamientos: 'Acompañamiento',
  bebidas: 'Bebida',
};

const controles = document.querySelector('#controles-menu');
const categorias = document.querySelector('#categorias');
const botones = categorias.querySelectorAll('button');
const buscar = document.querySelector('#buscar');
const orden = document.querySelector('#orden');
const catalogo = document.querySelector('#catalogo');
const cantidad = document.querySelector('#cantidad-resultados');
const sinResultados = document.querySelector('#sin-resultados');
const limpiarFiltros = document.querySelector('#limpiar-filtros');

const moneda = new Intl.NumberFormat('es-SV', { style: 'currency', currency: 'USD' });

let categoriaActiva = 'todas';

function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function renderizarMenu() {
  const consulta = normalizar(buscar.value);
  const coincidencias = productos.filter((producto) => {
    const coincideCategoria = categoriaActiva === 'todas' || producto.categoria === categoriaActiva;
    const contenido = normalizar(`${producto.nombre} ${producto.descripcion} ${etiquetas[producto.categoria]}`);
    return coincideCategoria && contenido.includes(consulta);
  });

  // filter crea una copia para que sort conserve el orden original de la carta.
  if (orden.value === 'precio-asc') {
    coincidencias.sort((a, b) => a.precio - b.precio);
  }
  if (orden.value === 'precio-desc') {
    coincidencias.sort((a, b) => b.precio - a.precio);
  }

  // Cada objeto se convierte en un article. La búsqueda se utiliza solo para filtrar.
  let fichas = '';
  for (const producto of coincidencias) {
    fichas += `
      <article class="producto">
        <img src="img/${producto.imagen}" alt="${producto.alt}" width="500" height="500" loading="lazy" decoding="async">
        <div class="producto-texto">
          <p class="producto-categoria">${etiquetas[producto.categoria]}</p>
          <div class="producto-linea">
            <h3>${producto.nombre}</h3>
            <p class="producto-precio">${moneda.format(producto.precio)}</p>
          </div>
          <p class="producto-descripcion">${producto.descripcion}</p>
        </div>
      </article>`;
  }

  catalogo.innerHTML = fichas;
  const total = coincidencias.length;
  cantidad.textContent = total === 1 ? '1 producto' : `${total} productos`;
  sinResultados.hidden = total > 0;
}

function seleccionarCategoria(categoria) {
  categoriaActiva = categoria;
  for (const boton of botones) {
    boton.setAttribute('aria-pressed', String(boton.dataset.categoria === categoria));
  }
  renderizarMenu();
}

categorias.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button[data-categoria]');
  if (boton) seleccionarCategoria(boton.dataset.categoria);
});

buscar.addEventListener('input', renderizarMenu);
orden.addEventListener('change', renderizarMenu);

limpiarFiltros.addEventListener('click', () => {
  buscar.value = '';
  orden.value = 'carta';
  seleccionarCategoria('todas');
  buscar.focus();
});

controles.hidden = false;
renderizarMenu();
