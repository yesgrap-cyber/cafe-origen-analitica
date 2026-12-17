// MiniReto 7: la misma pregunta de dos formas
const { generarVentas } = require('./generador');
const { valorVenta, normalizar } = require('./analitica');

// Cadena: 4 recorridos, 3 arreglos nuevos
function totalCiudadCadena(ventas, ciudad) {
  const objetivo = normalizar(ciudad);
  return ventas
    .map((v) => ({ ...v, ciudad: normalizar(v.ciudad) }))
    .filter((v) => v.ciudad === objetivo)
    .map((v) => valorVenta(v))
    .reduce((s, x) => s + x, 0);
}

// Una pasada: 1 recorrido, ningún arreglo nuevo
function totalCiudadUnaPasada(ventas, ciudad) {
  const objetivo = normalizar(ciudad);
  let total = 0;
  for (const v of ventas) {
    if (normalizar(v.ciudad) === objetivo) {
      total += valorVenta(v);
    }
  }
  return total;
}

const datos = generarVentas(10000);
const cadena = totalCiudadCadena(datos, 'Medellín');
const unaPasada = totalCiudadUnaPasada(datos, 'Medellín');
console.log('Cadena:', cadena);
console.log('Una pasada:', unaPasada);
console.log(cadena === unaPasada ? 'OK: dan lo mismo' : 'FALLA');

module.exports = { totalCiudadCadena, totalCiudadUnaPasada };
