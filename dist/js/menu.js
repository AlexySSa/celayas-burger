// Cambia este arreglo para actualizar el menú. Las fichas usan datos locales del proyecto.
const productos = [
  {
    nombre: 'La Clásica',
    categoria: 'hamburguesas',
    descripcion: 'Carne de res, queso, lechuga y tomate en pan de ajonjolí.',
    imagen: 'clasica.webp',
    alt: 'Hamburguesa con carne de res, queso, lechuga y tomate',
  },
  {
    nombre: 'Doble Celaya',
    categoria: 'hamburguesas',
    descripcion: 'Dos tortas de res, doble cheddar, pepinillos y salsa de la casa.',
    imagen: 'doble.webp',
    alt: 'Hamburguesa con dos tortas de carne, cheddar y pepinillos',
  },
  {
    nombre: 'Pollo Crujiente',
    categoria: 'hamburguesas',
    descripcion: 'Pollo empanizado, lechuga fresca y mayonesa.',
    imagen: 'pollo.webp',
    alt: 'Hamburguesa de pollo empanizado con lechuga',
  },
  {
    nombre: 'Combo para Dos',
    categoria: 'combos',
    descripcion: 'Dos hamburguesas clásicas, una porción de papas y dos bebidas.',
    imagen: 'combo.webp',
    alt: 'Dos hamburguesas con papas fritas y dos bebidas',
  },
  {
    nombre: 'Papas Fritas',
    categoria: 'acompanamientos',
    descripcion: 'Papas doradas con una porción de salsa para acompañar.',
    imagen: 'papas.webp',
    alt: 'Papas fritas doradas con una porción de salsa',
  },
  {
    nombre: 'Limonada',
    categoria: 'bebidas',
    descripcion: 'Bebida de limón servida con hielo.',
    imagen: 'limonada.webp',
    alt: 'Vaso de limonada con hielo y rodajas de limón',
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
const catalogo = document.querySelector('#catalogo');
const cantidad = document.querySelector('#cantidad-resultados');
const sinResultados = document.querySelector('#sin-resultados');
const limpiarFiltros = document.querySelector('#limpiar-filtros');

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

  // Cada objeto se convierte en un article. La búsqueda se utiliza solo para filtrar.
  let fichas = '';
  for (const producto of coincidencias) {
    fichas += `
      <article class="producto">
        <img src="img/${producto.imagen}" alt="${producto.alt}" width="500" height="500" loading="lazy" decoding="async">
        <div class="producto-texto">
          <p class="producto-categoria">${etiquetas[producto.categoria]}</p>
          <h3>${producto.nombre}</h3>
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

limpiarFiltros.addEventListener('click', () => {
  buscar.value = '';
  seleccionarCategoria('todas');
  buscar.focus();
});

controles.hidden = false;
renderizarMenu();
