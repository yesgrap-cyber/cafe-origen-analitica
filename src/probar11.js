const { catalogo, ventasDiarias } = require('./catalogo');
const o = require('./optimizadas');

console.log('Mejor semana (fuerza bruta):', o.mejorSemanaBruta(ventasDiarias, 7));
console.log('Mejor semana (ventana):     ', o.mejorSemana(ventasDiarias, 7));

for (const presupuesto of [100000, 140000, 40000]) {
  const par = o.parMasCercano(catalogo, presupuesto);
  const texto = par ? `${par[0].producto} + ${par[1].producto} = ${par[0].precio + par[1].precio}` : 'sin solución';
  console.log(presupuesto, '->', texto);
}
