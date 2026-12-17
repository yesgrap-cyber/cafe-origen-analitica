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

// MiniReto 11: la mejor semana y el presupuesto
// Fuerza bruta: suma cada bloque desde cero, O(n·k)
function mejorSemanaBruta(dias, k) {
  let mejor = null;
  for (let i = 0; i + k <= dias.length; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) suma += dias[j];
    if (mejor === null || suma > mejor.suma) mejor = { inicio: i, suma };
  }
  return mejor;
}

// Ventana deslizante: suma el día que entra y resta el que sale, O(n)
function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) return null;
  let suma = 0;
  for (let i = 0; i < k; i++) suma += dias[i];
  let mejor = { inicio: 0, suma };
  for (let i = k; i < dias.length; i++) {
    suma += dias[i] - dias[i - k];
    if (suma > mejor.suma) mejor = { inicio: i - k + 1, suma };
  }
  return mejor;
}

// Dos punteros sobre los precios ordenados, O(n log n) por el sort
function parMasCercano(catalogo, presupuesto) {
  const ordenado = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izq = 0;
  let der = ordenado.length - 1;
  let mejor = null;
  let mejorSuma = 0;
  while (izq < der) {
    const suma = ordenado[izq].precio + ordenado[der].precio;
    if (suma > presupuesto) {
      der--; // se pasa: baja el derecho
    } else {
      if (suma > mejorSuma) {
        mejor = [ordenado[izq], ordenado[der]];
        mejorSuma = suma;
      }
      izq++; // cabe: sube el izquierdo
    }
  }
  return mejor;
}

module.exports = {
  clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap,
  comboRegaloBruto, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico,
  mejorSemanaBruta, mejorSemana, parMasCercano,
};
