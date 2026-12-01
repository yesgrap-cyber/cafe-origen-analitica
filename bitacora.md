# Bitácora: Café Origen

## Diccionario de datos

Cada registro representa una línea de venta: un cliente compra un producto en una fecha y ciudad.

| Propiedad | Tipo | Significado |
|-----------|------|-------------|
| id        | number | Identificador único de la venta (1 a 12). |
| fecha     | string | Fecha de la venta en formato ISO `AAAA-MM-DD`. Es texto, no un objeto Date. |
| cliente   | string | Código del cliente (C01…C08). Un mismo cliente puede aparecer varias veces. |
| producto  | string | Nombre del producto vendido; incluye el gramaje cuando es café. |
| ciudad    | string | Ciudad donde se hizo la venta. |
| cantidad  | number | Unidades vendidas en esa línea. |
| precio    | number | Precio **unitario** en pesos colombianos (COP). El ingreso de la línea es `cantidad * precio`. |

Nota: `ventas[4]` es el quinto registro (los índices empiezan en 0).

## Casos borde detectados

| # | Problema | Dónde | Decisión |
|---|----------|-------|----------|
| 1 | Ciudad escrita distinto: `medellín` en minúscula vs `Medellín`. Si se agrupa por ciudad, contarían como dos ciudades distintas. | id 5 | Normalizar al analizar (quitar espacios y poner la primera letra en mayúscula) sin modificar `datos.js`, que conserva el dato original. |
| 2 | Cantidad igual a 0: una venta sin unidades. Aporta ingreso 0 y distorsiona promedios y conteos de ventas. | id 8 | Conservarla en los datos crudos, pero excluirla de ingresos, unidades y conteo de ventas efectivas. Documentar la exclusión. |
| 3 | Clientes repetidos: C01 aparece 3 veces, C02 y C03 dos veces. Contar registros no es lo mismo que contar clientes. | ids 1, 4, 11… | Para "número de clientes" usar valores únicos (por ejemplo con `Set`), nunca `ventas.length`. |
| 4 | Productos de naturaleza distinta (café vs accesorios como Prensa francesa y Molino manual) y precios muy diferentes. Un promedio global mezclaría peras con manzanas. | ids 3, 7, 11 | Al analizar, separar café de accesorios o analizar por producto. |
| 5 | Fechas como texto: no se pueden restar ni comparar como fechas reales. | todas | Convertir con `new Date(...)` solo cuando haga falta. El formato ISO permite ordenar alfabéticamente. |
