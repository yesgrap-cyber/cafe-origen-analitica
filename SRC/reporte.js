const { ventas } = require('./datos');
const a = require('./analitica');

const pesos = (n) => '$' + Math.round(n).toLocaleString('es-CO');
const porValor = (objeto) => Object.entries(objeto).sort((x, y) => y[1] - x[1]);

console.log('=== CAFÉ ORIGEN · REPORTE v0.1 ===');

console.log('Resumen general');
console.log('  Total vendido:     ', pesos(a.totalVendido(ventas)));
console.log('  Unidades vendidas: ', a.unidadesVendidas(ventas));
console.log('  Ticket promedio:   ', pesos(a.ticketPromedio(ventas)));
const m = a.ventaMayor(ventas);
console.log('  Venta mayor:       ', m
  ? `${pesos(a.valorVenta(m))} (venta ${m.id}, ${m.cliente}, ${m.producto}, ${a.nombreCiudad(m.ciudad)})`
  : 'sin ventas');

console.log('Ventas por ciudad');
for (const [ciudad, total] of porValor(a.totalPorCiudad(ventas))) {
  console.log(`  ${ciudad.padEnd(10)} ${pesos(total)}`);
}

console.log('Unidades por producto');
for (const [producto, unidades] of porValor(a.unidadesPorProducto(ventas))) {
  console.log(`  ${producto.padEnd(22)} ${unidades}`);
}

console.log('Top 3 por valor');
a.topProductosPorValor(ventas, 3).forEach(([producto, total], i) => {
  console.log(`  ${i + 1}. ${producto.padEnd(22)} ${pesos(total)}`);
});

const fecha = '2026-09-07';
const dia = a.ventasDelDia(ventas, fecha);
console.log(`Día ${fecha}: ${dia.length} ventas · total ${pesos(a.totalVendido(dia))} · ticket ${pesos(a.ticketPromedio(dia))}`);
