// MiniReto 5: las mismas funciones, pero contando operaciones en c.ops
const { valorVenta, nombreCiudad } = require('./analitica');

function totalVendidoC(ventas, c) {
  let total = 0;
  for (const venta of ventas) {
    c.ops++;
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorC(ventas, c) {
  let mayor = null;
  for (const venta of ventas) {
    c.ops++; // visitar la venta
    c.ops++; // comparar
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

function totalPorCiudadC(ventas, c) {
  const totales = {};
  for (const venta of ventas) {
    c.ops++;
    const ciudad = nombreCiudad(venta.ciudad);
    totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
  }
  return totales;
}

function primeraVentaC(ventas, c) {
  c.ops++;
  return ventas[0];
}

module.exports = { totalVendidoC, ventaMayorC, totalPorCiudadC, primeraVentaC };
