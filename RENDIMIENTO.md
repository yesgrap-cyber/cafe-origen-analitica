# Motor de analítica Café Origen · v0.2

| Función | Tiempo | Espacio | Justificación | Con 10.000 ventas |
|---|---|---|---|---|
| totalVendido | O(n) | O(1) | Un recorrido, un acumulador | 10.000 operaciones |
| ventaMayor | O(n) | O(1) | Un recorrido, guarda una referencia | 20.000 operaciones |
| totalCiudadUnaPasada | O(n) | O(1) | Un recorrido, un acumulador | 10.000 operaciones |
| totalCiudadCadena | O(n) | O(n) | 4 recorridos, 3 arreglos intermedios | Mismo valor que una pasada |
| clientesRecurrentes | O(n²) | O(r), r = clientes recurrentes | Compara cada venta con las siguientes | Unos 390 ms (medido) |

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
