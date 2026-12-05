// Precios y cantidades del pedido.
const menu = {
  filtrado: { nombre: 'Café filtrado', precio: 12, cantidad: 0 },
  bebida: { nombre: 'Espresso o bebida con leche', precio: 11, cantidad: 0 },
  salado: { nombre: 'Snack salado', precio: 9, cantidad: 0 },
  postre: { nombre: 'Postre', precio: 10, cantidad: 0 },
  combo: { nombre: 'Combo café + snack', precio: 18, cantidad: 0 }
};

let dia = 'Lunes';
let personas = 1;

const totalElemento = document.querySelector('#total');
const botonReservar = document.querySelector('#reserve-button');

function formatoSoles(monto) {
  return `S/ ${monto}`;
}

function actualizarPedido() {
  let total = 0;

  Object.entries(menu).forEach(([clave, producto]) => {
    total += producto.precio * producto.cantidad;
    document.querySelector(`#qty-${clave}`).textContent = producto.cantidad;
  });

  totalElemento.textContent = formatoSoles(total);
  actualizarEnlace(total);
}

function actualizarEnlace(total) {
  const lineasPedido = Object.values(menu)
    .filter(producto => producto.cantidad > 0)
    .map(producto => `- ${producto.nombre} x${producto.cantidad}`);

  const pedido = lineasPedido.length > 0 ? lineasPedido.join('\n') : '- Aún no he elegido productos';
  const mensaje = [
    '¡Hola, Grano & Mesa! Quiero reservar mi mañana de trabajo.',
    `Día: ${dia}`,
    `Personas: ${personas}`,
    'Horario: 9:00 a 12:00',
    'Pedido:',
    pedido,
    `Total estimado: ${formatoSoles(total)}`
  ].join('\n');

  botonReservar.href = `https://wa.me/51999999999?text=${encodeURIComponent(mensaje)}`;
}

document.querySelectorAll('.day-button').forEach(boton => {
  boton.addEventListener('click', () => {
    dia = boton.dataset.day;
    document.querySelectorAll('.day-button').forEach(opcion => {
      const elegido = opcion === boton;
      opcion.classList.toggle('selected', elegido);
      opcion.setAttribute('aria-pressed', elegido);
    });
    actualizarPedido();
  });
});

document.querySelectorAll('.people-button').forEach(boton => {
  boton.addEventListener('click', () => {
    personas = Number(boton.dataset.people);
    document.querySelectorAll('.people-button').forEach(opcion => {
      const elegido = opcion === boton;
      opcion.classList.toggle('selected', elegido);
      opcion.setAttribute('aria-pressed', elegido);
    });
    actualizarPedido();
  });
});

document.querySelectorAll('.quantity-button').forEach(boton => {
  boton.addEventListener('click', () => {
    const producto = menu[boton.dataset.item];
    producto.cantidad = Math.max(0, producto.cantidad + Number(boton.dataset.change));
    actualizarPedido();
  });
});

actualizarPedido();
