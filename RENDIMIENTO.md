# Motor de analítica Café Origen · v0.2

| Función | Tiempo | Espacio | Justificación | Con 10.000 ventas |
|---|---|---|---|---|
| totalVendido | O(n) | O(1) | Un recorrido, un acumulador | 10.000 operaciones |
| ventaMayor | O(n) | O(1) | Un recorrido, guarda una referencia | 20.000 operaciones |
| totalCiudadUnaPasada | O(n) | O(1) | Un recorrido, un acumulador | 10.000 operaciones |
| totalCiudadCadena | O(n) | O(n) | 4 recorridos, 3 arreglos intermedios | Mismo valor que una pasada |
| clientesRecurrentes | O(n²) | O(r), r = clientes recurrentes | Compara cada venta con las siguientes | Unos 390 ms (medido) |

## Otras funciones del reporte

n = número de ventas, c = ciudades, p = productos.

| Función | Tiempo | Espacio | Justificación |
|---|---|---|---|
| unidadesVendidas | O(n) | O(1) | Un recorrido, un acumulador |
| ticketPromedio | O(n) | O(1) | Un recorrido, un acumulador y un contador |
| ventasPorCiudad | O(n) | O(1) | Un recorrido, suma solo la ciudad buscada |
| totalPorCiudad | O(n) | O(c) | Un recorrido, guarda un total por ciudad |
| unidadesPorProducto | O(n) | O(p) | Un recorrido, guarda un total por producto |
| topProductosPorValor | O(n + p log p) | O(p) | Un recorrido y después ordena los productos |
| ventasDelDia | O(n) | O(n) | filter revisa todas las ventas y crea un arreglo |
| primeraVenta | O(1) | O(1) | Lee una sola posición |

## Operaciones según el tamaño de la entrada

| Ventas | totalVendido | ventaMayor | totalPorCiudad | primeraVenta | clientesRecurrentes (original) |
|---|---|---|---|---|---|
| 100 | 100 | 200 | 100 | 1 | 4.950 |
| 1.000 | 1.000 | 2.000 | 1.000 | 1 | 499.500 |
| 10.000 | 10.000 | 20.000 | 10.000 | 1 | 49.995.000 |
| 100.000 | 100.000 | 200.000 | 100.000 | 1 | 4.999.950.000 |

Las cuatro primeras columnas salen de `node src/medir.js`. La última se calcula con n × (n − 1) / 2 comparaciones.

## Proyección con 1.000.000 de ventas

| Reporte | Tiempo aproximado |
|---|---|
| totalVendido | 18 ms (medido) |
| ventaMayor | 19 ms (medido) |
| totalCiudadUnaPasada | 40 ms (medido) |
| totalCiudadCadena | 350 ms (medido) |
| clientesRecurrentes | 1 hora y 20 minutos (estimado) |

Los tiempos cambian según el equipo; lo importante es cómo crecen.

## Riesgos (de mayor a menor)

1. clientesRecurrentes: crece de forma cuadrática y con muchas ventas no termina a tiempo.
2. totalCiudadCadena: crea 3 arreglos nuevos y puede llenar la memoria del servidor.
3. Las demás funciones: crecen de forma lineal, riesgo bajo.

## Plan de optimización (todavía no se implementa)

- ¿Qué trabajo se repite? Cada venta vuelve a buscar al cliente en todas las demás.
- ¿Qué se podría guardar? Un registro de los clientes ya vistos.

## v1.0: antes y después

| Versión | 10.000 ventas | 100.000 ventas |
|---|---|---|
| v0.1: clientes recurrentes original | 411 ms | 123 s (unos 2 minutos) |
| v1.0: reporte completo | 56 ms | 309 ms |

El reporte v1.0 cumple el límite de 1 segundo con 100.000 ventas. La diferencia se logró recordando los clientes ya vistos en un Set: se pasó de O(n²) a O(n) usando un poco más de memoria.

## Algoritmos optimizados (v1.0)

| Función | Tiempo | Espacio | Justificación |
|---|---|---|---|
| clientesRecurrentesSet | O(n) | O(n) | Un recorrido, consultar un Set es O(1) en promedio |
| clientesRecurrentesMap | O(n) | O(n) | Un recorrido para contar y otro sobre los clientes |
| comboRegaloBruto | O(n²) | O(1) | Prueba todas las parejas (n = productos del catálogo) |
| comboRegalo | O(n) | O(n) | Un recorrido, busca el complemento en un Map |
| productoEstrellaPorCiudad | O(n) | O(c × p) | Un recorrido contando en un Map por ciudad |
| primerClienteUnico | O(n) | O(n) | Cuenta con un Map y recorre las ventas otra vez |
| mejorSemanaBruta | O(n × k) | O(1) | Suma cada bloque de k días desde cero (n = días) |
| mejorSemana | O(n) | O(1) | Ventana deslizante: suma el día que entra y resta el que sale |
| parMasCercano | O(n log n) | O(n) | Ordena una copia del catálogo y usa dos punteros |

## Antes y después en operaciones (clientes recurrentes)

| Ventas | Antes: comparaciones | Después: ventas revisadas con Set | Veces menos |
|---|---|---|---|
| 100 | 4.950 | 100 | 49,5 |
| 1.000 | 499.500 | 1.000 | 499,5 |
| 10.000 | 49.995.000 | 10.000 | 4.999,5 |
| 100.000 | 4.999.950.000 | 100.000 | 49.999,5 |

La versión original compara cada venta con todas las siguientes. La versión con Set revisa cada venta una sola vez, por eso la diferencia crece cuando hay más datos.
