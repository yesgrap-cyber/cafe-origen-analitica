const { ventas } = require('./datos');
const a = require('./analitica');

function verificar(nombre, ciclo, metodo) {
  const ok = JSON.stringify(ciclo) === JSON.stringify(metodo);
  console.log(nombre.padEnd(28), ok ? 'OK' : 'FALLA', `(${JSON.stringify(ciclo?.id ?? ciclo)} / ${JSON.stringify(metodo?.id ?? metodo)})`);
}

const casos = { completo: ventas, 'un elemento': [ventas[0]], 'vacío': [] };

for (const [caso, datos] of Object.entries(casos)) {
  console.log(`--- Arreglo ${caso} ---`);
  verificar('totalVendido', a.totalVendido(datos), a.totalVendidoM(datos));
  verificar('unidadesVendidas', a.unidadesVendidas(datos), a.unidadesVendidasM(datos));
  verificar('ventaMayor', a.ventaMayor(datos), a.ventaMayorM(datos));
  verificar('ticketPromedio', a.ticketPromedio(datos), a.ticketPromedioM(datos));
  verificar('ventasPorCiudad Medellín', a.ventasPorCiudad(datos, 'Medellín'), a.ventasPorCiudadM(datos, 'Medellín'));
}

const porCiudad = a.totalPorCiudad(ventas);
console.log('totalPorCiudad ->', porCiudad);
console.log('Exactamente 4 ciudades:', Object.keys(porCiudad).length === 4 ? 'OK' : 'FALLA');
