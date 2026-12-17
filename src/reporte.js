// Analítica Café Origen v1.0
// Uso: node src/reporte.js           (12 ventas de ejemplo)
//      node src/reporte.js 100000    (genera 100.000 ventas)
const a = require('./analitica');
const o = require('./optimizadas');
const { generarVentas } = require('./generador');
const { catalogo, ventasDiarias } = require('./catalogo');

const n = Number(process.argv[2]);
const ventas = n > 0 ? generarVentas(n) : require('./datos').ventas;

const pesos = (valor) => '$' + Math.round(valor).toLocaleString('es-CO');
const porValor = (objeto) => Object.entries(objeto).sort((x, y) => y[1] - x[1]);

console.time('Reporte v1.0');
console.log('=== Analítica Café Origen · v1.0 ===');

console.log('Resumen general');
console.log('  Total vendido:     ', pesos(a.totalVendido(ventas)));
console.log('  Unidades vendidas: ', a.unidadesVendidas(ventas));
console.log('  Ticket promedio:   ', pesos(a.ticketPromedio(ventas)));
const m = a.ventaMayor(ventas);
console.log('  Venta mayor:       ', m
  ? `${pesos(a.valorVenta(m))} (venta ${m.id}, ${m.cliente}, ${m.producto})`
  : 'sin ventas');

console.log('Ventas por ciudad');
for (const [ciudad, total] of porValor(a.totalPorCiudad(ventas))) {
  console.log(`  ${ciudad.padEnd(10)} ${pesos(total)}`);
}

console.log('Top 3 por valor');
a.topProductosPorValor(ventas, 3).forEach(([producto, total], i) => {
  console.log(`  ${i + 1}. ${producto.padEnd(22)} ${pesos(total)}`);
});

console.log('Clientes recurrentes:', o.clientesRecurrentesSet(ventas).length);

console.log('Producto estrella por ciudad');
for (const [ciudad, producto] of Object.entries(o.productoEstrellaPorCiudad(ventas))) {
  console.log(`  ${ciudad.padEnd(10)} ${producto}`);
}

const combo = o.comboRegalo(catalogo, 87000);
console.log('Combo para tarjeta de $87.000:', combo ? combo.map((p) => p.producto).join(' + ') : 'sin combinación');
console.log('Cliente para cupón:', o.primerClienteUnico(ventas) ?? 'ninguno');

const s = o.mejorSemana(ventasDiarias, 7);
console.log(`Mejor semana de septiembre: del ${s.inicio + 1} al ${s.inicio + 7}`);

console.timeEnd('Reporte v1.0');
