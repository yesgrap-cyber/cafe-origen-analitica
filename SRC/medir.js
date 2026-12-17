// MiniReto 5: cuántas operaciones hace cada función cuando crecen los datos
const { generarVentas } = require('./generador');
const {
  totalVendidoC, ventaMayorC, totalPorCiudadC, primeraVentaC,
} = require('./instrumentadas');

function contar(funcion, ventas) {
  const c = { ops: 0 };
  funcion(ventas, c);
  return c.ops;
}

const tabla = [];
for (const n of [100, 1000, 10000, 100000]) {
  const ventas = generarVentas(n);
  tabla.push({
    n: n,
    totalVendido: contar(totalVendidoC, ventas),
    ventaMayor: contar(ventaMayorC, ventas),
    totalPorCiudad: contar(totalPorCiudadC, ventas),
    primeraVenta: contar(primeraVentaC, ventas),
  });
}
console.table(tabla);
