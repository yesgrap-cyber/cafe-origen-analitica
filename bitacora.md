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
| 6 | Ciudad con un espacio invisible al final: `"medellín "` y `"Bogotá "`. | ids 5 y 12 | Aplicar `trim()` antes de comparar o agrupar, sin modificar `datos.js`. |

### Casos borde probados

| Tipo | Caso | Cómo lo maneja el algoritmo | Dónde se prueba |
|---|---|---|---|
| Vacío | Arreglo sin ventas | Los totales dan 0, la venta mayor es null, el ticket es 0 y no hay recurrentes | probar.js, verificar.js, verificar9.js |
| Repetidos | C01 compra 3 veces | Aparece una sola vez porque se guarda en un Set | verificar9.js |
| Repetidos | La misma ciudad escrita distinto o con espacios | Se quitan los espacios y se pasa a minúscula antes de comparar | probar.js, verificar.js |
| Extremo | Un solo registro | Los totales son los de ese registro y no hay recurrentes | probar.js, verificar.js, verificar9.js |
| Extremo | Todas las ventas del mismo cliente | Devuelve solo ese cliente | verificar9.js |
| Extremo | Todos los clientes distintos | Devuelve un arreglo vacío | verificar9.js |
| Extremo | Venta con cantidad 0 | Aporta 0 pesos y no cuenta en el ticket promedio | verificar.js |
| Extremo | Presupuesto que no alcanza | Responde "sin solución" | probar11.js |
| Extremo | 100.000 ventas | El reporte termina en menos de 1 segundo | reporte.js 100000 |

## Reto 2: Plan en pseudocódigo

### valorVenta(venta)
    devolver venta.cantidad * venta.precio

### totalVendido(ventas)
    total = 0                          (inicio: 0, el neutro de la suma)
    para cada venta en ventas:         (recorro todas)
        total = total + valorVenta(venta)
    devolver total
    Arreglo vacío: no entra al ciclo y devuelve 0.

### unidadesVendidas(ventas)
    unidades = 0
    para cada venta en ventas:
        unidades = unidades + venta.cantidad
    devolver unidades
    Arreglo vacío: devuelve 0.

### ventaMayor(ventas)
    mayor = null                       (aún no he visto ninguna venta)
    para cada venta en ventas:
        si mayor es null O valorVenta(venta) > valorVenta(mayor):
            mayor = venta
    devolver mayor                     (el registro completo)
    Arreglo vacío: devuelve null.

### ticketPromedio(ventas)
    total = 0
    validas = 0                        (contador)
    para cada venta en ventas:
        si venta.cantidad > 0:         (condición: venta válida)
            total = total + valorVenta(venta)
            validas = validas + 1
    si validas es 0: devolver 0        (evita dividir entre cero)
    devolver total / validas

### ventasPorCiudad(ventas, ciudad)
    buscada = ciudad sin espacios y en minúscula
    total = 0
    para cada venta en ventas:
        si venta.ciudad sin espacios y en minúscula == buscada:
            total = total + valorVenta(venta)
    devolver total
    Arreglo vacío o ciudad sin ventas: devuelve 0.


### Comportamiento con arreglo vacío
| Función | Devuelve | Justificación |
|---|---|---|
| totalVendido | 0 | Sin ventas, se vendió 0. Es el valor neutro de la suma. |
| unidadesVendidas | 0 | Igual que el total. |
| ventaMayor | null | No existe un registro que devolver; null significa "no hay". |
| ticketPromedio | 0 | Evita dividir 0/0 (NaN). Se eligió 0 por simplicidad; null también sería válido. |
| ventasPorCiudad | 0 | Sin ventas en esa ciudad, el total es 0. |

## Trazas manuales

### Traza de totalVendido (muestra completa)

| Iteración | id | cantidad × precio | valorVenta | total acumulado |
|---|---|---|---|---|
| inicio | | | | 0 |
| 1 | 1 | 2 × 42000 | 84000 | 84000 |
| 2 | 2 | 1 × 26000 | 26000 | 110000 |
| 3 | 3 | 1 × 95000 | 95000 | 205000 |
| 4 | 4 | 1 × 42000 | 42000 | 247000 |
| 5 | 5 | 3 × 45000 | 135000 | 382000 |
| 6 | 6 | 2 × 26000 | 52000 | 434000 |
| 7 | 7 | 1 × 120000 | 120000 | 554000 |
| 8 | 8 | 0 × 42000 | 0 | 554000 |
| 9 | 9 | 2 × 45000 | 90000 | 644000 |
| 10 | 10 | 4 × 42000 | 168000 | 812000 |
| 11 | 11 | 1 × 95000 | 95000 | 907000 |
| 12 | 12 | 3 × 26000 | 78000 | **985000** |

El programa devolvió 985000 y la traza también da 985000: coincide.

### Traza de ventaMayor (muestra completa)

| id | valorVenta | ¿Supera el valor de `mayor`? | `mayor` después |
|---|---|---|---|
| inicio | | | null |
| 1 | 84000 | sí (mayor es null) | id 1 |
| 2 | 26000 | no | id 1 |
| 3 | 95000 | sí | id 3 |
| 4 | 42000 | no | id 3 |
| 5 | 135000 | sí | id 5 |
| 6 | 52000 | no | id 5 |
| 7 | 120000 | no | id 5 |
| 8 | 0 | no | id 5 |
| 9 | 90000 | no | id 5 |
| 10 | 168000 | sí | **id 10** |
| 11 | 95000 | no | id 10 |
| 12 | 78000 | no | id 10 |

El programa devolvió el registro con id 10 (valor 168000) y la traza también: coincide.

## Depuración

### Código del Robot: el promedio daba NaN
`ventas.reduce((s, v) => s + v.cantidad * v.precio) / ventas.length`

Causa: `reduce` no tiene valor inicial, así que en la primera vuelta `s` es el primer objeto y la suma se vuelve texto (`[object Object]26000...`). Al dividirlo sale `NaN`.
Corrección: pasar `0` como valor inicial.

### Errores reportados por Gerencia

| Paso | Error 1 | Error 2 |
|---|---|---|
| Síntoma | Bogotá aparece dos veces | El ticket promedio sale NaN |
| Entrada | venta 12: ciudad `"Bogotá "` | `ventasDelDia(ventas, "2026-09-07")` devuelve `[]` |
| Hipótesis | Hay un espacio invisible | Se divide entre cero ventas |
| Prueba | Imprimir las ciudades entre corchetes | Total y cantidad del día: 0 y 0 |
| Causa | Se agrupa sin normalizar | `0 / 0` da `NaN` en JavaScript |
| Corrección | Agrupar por `nombreCiudad` | Sin ventas válidas, devolver 0 |

## MiniReto 5: ¿Cuánto cuesta cada reporte?

Predicción: si n se multiplica por 10, ¿por cuánto se multiplican las operaciones?

| Función | Predicción | Resultado con medir.js |
|---|---|---|
| totalVendido | × 10 | × 10 |
| ventaMayor | × 10 | × 10 |
| totalPorCiudad | × 10 | × 10 |
| primeraVenta | × 1 | × 1 |

ventaMayor hace 2 operaciones por venta (visitar y comparar), pero 2n sigue siendo O(n).

## MiniReto 6: El reporte que se volvió lento

Traza con 5 ventas:

| Venta | Se compara con | Comparaciones |
|---|---|---|
| 1 | 2, 3, 4, 5 | 4 |
| 2 | 3, 4, 5 | 3 |
| 3 | 4, 5 | 2 |
| 4 | 5 | 1 |
| Total | | 10 |

Con n ventas son n × (n − 1) / 2 comparaciones: O(n²).

`includes` también recorre un arreglo, pero `&&` hace que solo se ejecute cuando los clientes coinciden. Si se ejecutara en cada vuelta, podría llegar a O(n³).

Tiempos medidos:

| Ventas | Tiempo | Frente al anterior |
|---|---|---|
| 1.000 | 7 ms | - |
| 2.000 | 16 ms | × 2,2 |
| 4.000 | 62 ms | × 4,0 |
| 8.000 | 261 ms | × 4,2 |
| 16.000 | 1.279 ms | × 4,9 |

Estimación: con 100.000 ventas (n × 6,25, tiempo × 39) tardaría unos 50 segundos. Con 1.000.000 (n × 62,5, tiempo × 3.900) tardaría cerca de 1 hora y 20 minutos.

**Explicación para la gerente:** para saber quién compra más de una vez, el reporte revisa cada venta contra todas las que vienen después. Cuando las ventas se duplican, el trabajo se multiplica más o menos por cuatro. Con un millón de ventas, lo que hoy tarda segundos pasaría a tardar más de una hora.

## MiniReto 7: Tiempo, memoria y cadenas de métodos

| Versión de totalCiudad | Recorridos | Arreglos nuevos | Tiempo | Espacio |
|---|---|---|---|---|
| Cadena (map, filter, map, reduce) | 4 | 3 | O(n) | O(n) |
| Una pasada (for...of) | 1 | 0 | O(n) | O(1) |

Las dos dan el mismo resultado con 10.000 ventas.

Memoria del motor: totalPorCiudad usa O(ciudades) y topProductosPorValor usa O(productos). Crecen con las categorías, no con las ventas.

Decisión: en el motor dejo la versión de una pasada porque usa menos memoria, aunque la cadena se lee mejor.

## MiniReto 8: Revisión de un compañero

Observación (revisión hecha con Claude, una IA): en el MiniReto 6 estimé unos 50 segundos para clientes recurrentes con 100.000 ventas, pero al medirlo en el MiniReto 9 tardó 123 segundos.

Mi respuesta: la estimación salió de proyectar el tiempo de 16.000 ventas, así que era solo una aproximación. Con más datos también pesan el acceso a memoria y la búsqueda con `includes` en una lista de miles de clientes. Cuando hay una medición real, me quedo con la medida, y la conclusión no cambia: la versión original no cumple el límite de 1 segundo.

## MiniReto 9: Clientes recurrentes

### 1. Entender
- Entrada: arreglo de ventas con la misma forma que `datos.js`.
- Salida: arreglo de códigos de cliente con 2 o más ventas, sin repetidos.
- Restricción: 100.000 ventas en menos de 1 segundo.
- Decisión: se cuentan filas de venta, incluida la del id 8 (cantidad 0), porque
  el cliente C06 sí hizo el pedido. Con los datos del Día 1 el resultado es C01, C02 y C03.

### 2. Ejemplos y casos borde
| Entrada | Salida esperada |
|---|---|
| Datos del Día 1 (12 ventas) | C01, C02, C03 |
| Arreglo vacío | [] |
| Un solo registro | [] |
| Todas las ventas del mismo cliente | [ese cliente] |
| Todos los clientes distintos | [] |
| Cliente con 3 compras (C01) | aparece una sola vez |

### 3. Fuerza bruta
    recurrentes = []
    para cada venta i:
        para cada venta j que viene después de i:
            si tienen el mismo cliente y no está en recurrentes: lo agrego
Complejidad: O(n²). Con 100.000 ventas son unos 5.000 millones de comparaciones.

### 4. Idea de optimización
El trabajo repetido es recorrer todo el arreglo para cada venta.
Si recuerdo lo ya visto en un Set o un Map, consulto en tiempo constante
y basta una sola pasada: O(n).

### 5. Implementación
`clientesRecurrentesSet`, `comprasPorCliente` y `clientesRecurrentesMap` en `src/optimizadas.js`.

### 6. Pruebas
Comparo las tres versiones, ordenadas, con los datos del Día 1 y con 5.000 ventas generadas.

### Tabla de tiempos (ms)

| Ventas | Original | Set | Map |
|---|---|---|---|
| 1.000 | 6,6 | 0,4 | 2,8 |
| 10.000 | 405 | 3,9 | 4,1 |
| 100.000 | 123.063 (unos 2 minutos) | 51 | 104 |

La original crece de forma cuadrática. Set y Map crecen de forma lineal y con 100.000 ventas cumplen el límite de 1 segundo.

## MiniReto 10: Combos de regalo y frecuencias

| Función | Estrategia | Tiempo |
|---|---|---|
| comboRegaloBruto | probar todas las parejas | O(n²) |
| comboRegalo | Map (complemento) | O(n) |
| productoEstrellaPorCiudad | un Map de conteo por ciudad | O(n) |
| primerClienteUnico | Map de conteo y un segundo recorrido | O(n) |

Error que evité: si guardo el precio antes de preguntar, con 84.000 devuelve dos veces el mismo producto. Primero se pregunta y después se guarda.

Pruebas: 87.000 (Huila 500 g + Sierra 500 g), 61.000 (Nariño 250 g + Taza) y 84.000 (sin combinación).

## MiniReto 11: La mejor semana y el presupuesto

| Función | Estrategia | Tiempo |
|---|---|---|
| mejorSemanaBruta | sumar cada bloque desde cero | O(n·k) |
| mejorSemana | ventana deslizante | O(n) |
| parMasCercano | ordenar y usar dos punteros | O(n log n) |

En la ventana hay que restar el día que sale; si se olvida, termina sumando todo el mes.

Pruebas: la mejor semana es del día 24 al 30 (3.670 mil). Presupuesto 100.000 da 97.000, 140.000 da 140.000 y 40.000 no tiene solución.

Las ventas diarias de septiembre se leyeron de la gráfica de la clase y se comprobaron con sus totales.

## MiniReto 12: Cierre de la semana (v1.0)

| MiniRetos | Versión | Qué hice |
|---|---|---|
| 1 a 4 | v0.1 | Datos, indicadores, agrupaciones y primer reporte |
| 5 a 8 | v0.2 | Contar operaciones, medir y encontrar el punto débil |
| 9 a 12 | v1.0 | Set, Map, ventana deslizante, dos punteros y reporte final |

Método usado: entender, ejemplos, fuerza bruta, optimizar, implementar y probar.
