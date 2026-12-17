// MiniReto 6: clientes que compraron 2 veces o más. Tiempo O(n²)
const { generarVentas } = require('./generador');
const { ventas } = require('./datos');

function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente &&
          !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// Esto solo corre con: node SRC/recurrentes.js
if (require.main === module) {
  console.log('Recurrentes con los 12 datos:', clientesRecurrentes(ventas));

  for (const n of [1000, 2000, 4000, 8000, 16000]) {
    const datos = generarVentas(n);
    console.time(`n = ${n}`);
    clientesRecurrentes(datos);
    console.timeEnd(`n = ${n}`);
  }
}

module.exports = { clientesRecurrentes };
