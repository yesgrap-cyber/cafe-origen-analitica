const { nombreCiudad } = require('./analitica');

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

// MiniReto 10: combos de regalo y frecuencias
// Fuerza bruta: prueba todas las parejas, O(n²)
function comboRegaloBruto(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

// Con Map: un solo recorrido, O(n). Primero pregunta y después guarda
function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const p of catalogo) {
    const falta = valor - p.precio;
    if (vistos.has(falta)) return [vistos.get(falta), p];
    vistos.set(p.precio, p);
  }
  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const porCiudad = new Map();
  for (const venta of ventas) {
    if (venta.cantidad === 0) continue;
    const ciudad = nombreCiudad(venta.ciudad);
    if (!porCiudad.has(ciudad)) porCiudad.set(ciudad, new Map());
    const conteo = porCiudad.get(ciudad);
    conteo.set(venta.producto, (conteo.get(venta.producto) || 0) + 1);
  }

  const estrellas = {};
  for (const [ciudad, conteo] of porCiudad) {
    let estrella = null;
    let veces = 0;
    for (const [producto, n] of conteo) {
      if (n > veces) { // en empate gana el que apareció primero
        estrella = producto;
        veces = n;
      }
    }
    estrellas[ciudad] = estrella;
  }
  return estrellas;
}

function primerClienteUnico(ventas) {
  const compras = comprasPorCliente(ventas);
  for (const venta of ventas) {
    if (compras.get(venta.cliente) === 1) return venta.cliente;
  }
  return null;
}

module.exports = {
  clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap,
  comboRegaloBruto, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico,
};
