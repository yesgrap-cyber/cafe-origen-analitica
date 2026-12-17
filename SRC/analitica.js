function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}


function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total += valorVenta(venta);
  }
  return total;
}


function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades += venta.cantidad;
  }
  return unidades;
}


function ventaMayor(ventas) {
  let mayor = null;
  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}


function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      validas++;
    }
  }
  if (validas === 0) {
    return 0; // evita 0 / 0 = NaN
  }
  return total / validas;
}


function ventasPorCiudad(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}

const normalizar = (texto) => texto.trim().toLowerCase();
const nombreCiudad = (texto) => {
  const t = normalizar(texto);
  return t.charAt(0).toUpperCase() + t.slice(1); // "medellín " -> "Medellín"
};

// MiniReto 3: las mismas preguntas con métodos
const totalVendidoM = (ventas) => ventas.reduce((s, v) => s + valorVenta(v), 0);
const unidadesVendidasM = (ventas) => ventas.reduce((s, v) => s + v.cantidad, 0);
const ventaMayorM = (ventas) =>
  ventas.reduce((mayor, v) => (mayor === null || valorVenta(v) > valorVenta(mayor) ? v : mayor), null);
const ticketPromedioM = (ventas) => {
  const validas = ventas.filter((v) => v.cantidad > 0);
  return validas.length === 0 ? 0 : totalVendidoM(validas) / validas.length;
};
const ventasPorCiudadM = (ventas, ciudad) =>
  totalVendidoM(ventas.filter((v) => normalizar(v.ciudad) === normalizar(ciudad)));

function totalPorCiudad(ventas) {
  return ventas.reduce((acc, v) => {
    const c = nombreCiudad(v.ciudad);
    acc[c] = (acc[c] || 0) + valorVenta(v);
    return acc;
  }, {});
}

function unidadesPorProducto(ventas) {
  return ventas.reduce((acc, v) => {
    acc[v.producto] = (acc[v.producto] || 0) + v.cantidad;
    return acc;
  }, {});
}

function topProductosPorValor(ventas, k) {
  const porProducto = ventas.reduce((acc, v) => {
    acc[v.producto] = (acc[v.producto] || 0) + valorVenta(v);
    return acc;
  }, {});
  return Object.entries(porProducto)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k);
}

// MiniReto 4
const ventasDelDia = (ventas, fecha) => ventas.filter((v) => v.fecha === fecha);

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  normalizar, nombreCiudad,
  totalVendidoM, unidadesVendidasM, ventaMayorM, ticketPromedioM, ventasPorCiudadM,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia,
};