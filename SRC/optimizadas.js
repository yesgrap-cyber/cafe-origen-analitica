// MiniReto 9: clientes recurrentes en tiempo lineal O(n)

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);   
    } else {
      vistos.add(venta.cliente);      
    }
  }
  return [...recurrentes];
}


function comprasPorCliente(ventas) {
  const conteo = new Map();
  for (const venta of ventas) {
    if (conteo.has(venta.cliente)) {
      conteo.set(venta.cliente, conteo.get(venta.cliente) + 1);
    } else {
      conteo.set(venta.cliente, 1);
    }
  }
  return conteo;
}


function clientesRecurrentesMap(ventas) {
  const conteo = comprasPorCliente(ventas);
  const recurrentes = [];
  for (const [cliente, compras] of conteo) {
    if (compras >= 2) {
      recurrentes.push(cliente);
    }
  }
  return recurrentes;
}

module.exports = { clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap };
