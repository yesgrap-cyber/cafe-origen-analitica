const { ventas } = require('./datos');
const {
  totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad,
} = require('./analitica');

const uno = [ventas[0]];  
const vacio = [];          

console.log('--- Arreglo completo ---');
console.log('Total vendido:', totalVendido(ventas));
console.log('Unidades:', unidadesVendidas(ventas));
console.log('Venta mayor:', ventaMayor(ventas));
console.log('Ticket promedio:', ticketPromedio(ventas));
console.log('Medellín:', ventasPorCiudad(ventas, 'Medellín'));

console.log('--- Un solo elemento ---');
console.log('Total vendido:', totalVendido(uno));
console.log('Unidades:', unidadesVendidas(uno));
console.log('Venta mayor:', ventaMayor(uno));
console.log('Ticket promedio:', ticketPromedio(uno));
console.log('Medellín:', ventasPorCiudad(uno, 'Medellín'));

console.log('--- Arreglo vacío ---');
console.log('Total vendido:', totalVendido(vacio));
console.log('Unidades:', unidadesVendidas(vacio));
console.log('Venta mayor:', ventaMayor(vacio));
console.log('Ticket promedio:', ticketPromedio(vacio));
console.log('Medellín:', ventasPorCiudad(vacio, 'Medellín'));

console.log('--- Normalización ---');
const conEspacios = [{ id: 99, ciudad: 'medellín ', cantidad: 1, precio: 1000 }];
console.log('Con espacio sobrante:', ventasPorCiudad(conEspacios, ' MEDELLÍN'));