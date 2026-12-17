const CATALOGO = [
  { producto: 'Origen Huila 500 g',  precio: 42000 },
  { producto: 'Origen Nariño 250 g', precio: 26000 },
  { producto: 'Origen Sierra 500 g', precio: 45000 },
  { producto: 'Prensa francesa',     precio: 95000 },
  { producto: 'Molino manual',       precio: 120000 },
];

const CIUDADES = ['Medellín', 'Bogotá', 'Cali', 'Pereira'];


function enteroAleatorio(max) {
  return Math.floor(Math.random() * max);
}

function generarVentas(n) {
  const ventas = [];
  const totalClientes = Math.max(8, Math.floor(n / 2));  // crece con n

  for (let i = 1; i <= n; i++) {
    const item = CATALOGO[enteroAleatorio(CATALOGO.length)];
    const dia = 1 + enteroAleatorio(30);
    const numeroCliente = 1 + enteroAleatorio(totalClientes);

    ventas.push({
      id: i,
      fecha: '2026-09-' + String(dia).padStart(2, '0'),
      cliente: 'C' + String(numeroCliente).padStart(2, '0'),
      producto: item.producto,
      ciudad: CIUDADES[enteroAleatorio(CIUDADES.length)],
      cantidad: enteroAleatorio(5),   // 0 a 4, así aparecen ventas con 0
      precio: item.precio,
    });
  }
  return ventas;
}

module.exports = { generarVentas };