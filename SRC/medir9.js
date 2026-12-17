const { generarVentas } = require('./generador');
const { clientesRecurrentes: clientesRecurrentesOriginal } = require('./recurrentes');
const { clientesRecurrentesSet, clientesRecurrentesMap } = require('./optimizadas');

const tamanos = [1000, 10000, 100000];
const LIMITE_ORIGINAL = 10000;   

for (const n of tamanos) {
  const datos = generarVentas(n);
  console.log('--- ' + n + ' ventas ---');

  if (n <= LIMITE_ORIGINAL) {
    console.time('original ' + n);
    clientesRecurrentesOriginal(datos);
    console.timeEnd('original ' + n);
  } else {
    console.log('original ' + n + ': omitida (cuadrática, tardaría minutos)');
  }

  console.time('set ' + n);
  clientesRecurrentesSet(datos);
  console.timeEnd('set ' + n);

  console.time('map ' + n);
  clientesRecurrentesMap(datos);
  console.timeEnd('map ' + n);
}