const { ventas } = require('./datos');
const { generarVentas } = require('./generador');
const { clientesRecurrentes: clientesRecurrentesOriginal } = require('./recurrentes');
const { clientesRecurrentesSet, clientesRecurrentesMap } = require('./optimizadas');

// Compara dos arreglos ignorando el orden (copia y ordena ambos).
function igualesOrdenados(a, b) {
  return JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
}

function verificar(nombre, datos) {
  const o = clientesRecurrentesOriginal(datos);
  const s = clientesRecurrentesSet(datos);
  const m = clientesRecurrentesMap(datos);
  console.log(nombre, '| Set = original:', igualesOrdenados(o, s),
                      '| Map = original:', igualesOrdenados(o, m));
}

verificar('Datos del Día 1 ', ventas);
verificar('5.000 generadas ', generarVentas(5000));
verificar('Arreglo vacío   ', []);
verificar('Un registro     ', [ventas[0]]);

// Casos extremos: todas las ventas del mismo cliente y todos distintos
const mismoCliente = [ventas[0], ventas[3], ventas[10]]; // las 3 son de C01
const todosDistintos = [ventas[0], ventas[1], ventas[2]]; // C01, C02 y C03
verificar('Mismo cliente   ', mismoCliente);
verificar('Todos distintos ', todosDistintos);

console.log('Mismo cliente (esperado C01):', clientesRecurrentesSet(mismoCliente));
console.log('Todos distintos (esperado vacio):', clientesRecurrentesSet(todosDistintos));
console.log('Recurrentes Día 1:', clientesRecurrentesSet(ventas).sort());