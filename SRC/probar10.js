const { ventas } = require('./datos');
const { catalogo } = require('./catalogo');
const o = require('./optimizadas');

const nombres = (combo) => (combo ? combo.map((p) => p.producto).join(' + ') : 'sin combinación');

for (const valor of [87000, 61000, 84000]) {
  console.log('Tarjeta', valor);
  console.log('  Fuerza bruta:', nombres(o.comboRegaloBruto(catalogo, valor)));
  console.log('  Con Map:     ', nombres(o.comboRegalo(catalogo, valor)));
}

console.log('Producto estrella:', o.productoEstrellaPorCiudad(ventas));
console.log('Cliente para cupón:', o.primerClienteUnico(ventas));
