# Bitácora - Patitas

## MiniReto 1: nodos

```
cabeza
  |
[Vacunación 02/02] -> [Control de peso 15/03] -> [Limpieza dental 20/05] -> null
```

Total: $275.000.

Enlace perdido: si hago nodo1.siguiente = null, el recorrido imprime solo la vacunación y el total queda en $85.000. Los otros dos nodos siguen existiendo en las variables, pero desde la cabeza ya no hay camino para llegar a ellos. Si no tuviera esas variables, se perderían.

(Nodo empezó en src/ y en el último MiniReto pasó a src/estructuras/.)

## MiniReto 2: la lista

| Caso | Qué cambia al agregar al final | Qué cambia al agregar al inicio |
|---|---|---|
| Vacía | cabeza y cola apuntan al nuevo | cabeza y cola apuntan al nuevo |
| Un nodo | cola.siguiente y cola | nuevo.siguiente y cabeza |
| Varios | cola.siguiente y cola | nuevo.siguiente y cabeza |

```
Agregar al final
vacía:    null                  ->  [N]                        (cabeza y cola en N)
un nodo:  [A]                   ->  [A] -> [N]                 (cola en N)
varios:   [A] -> [B] -> [C]     ->  [A] -> [B] -> [C] -> [N]   (cola en N)

Agregar al inicio
vacía:    null                  ->  [N]                        (cabeza y cola en N)
un nodo:  [A]                   ->  [N] -> [A]                 (cabeza en N)
varios:   [A] -> [B] -> [C]     ->  [N] -> [A] -> [B] -> [C]   (cabeza en N)
```

agregarAlFinal, agregarAlInicio, estaVacia y obtenerTamanio son O(1). recorrer y aArreglo son O(n).

## MiniReto 3: corregir el historial

```
Eliminar la cabeza:      cabeza -> [A] -> [B] -> [C]     queda cabeza -> [B] -> [C]
Eliminar uno del medio:  [A] -> [B] -> [C]               queda [A] -> [C]
Eliminar la cola:        [A] -> [B] -> [C] (cola)        queda [A] -> [B] (cola) -> null
```

buscar, insertarDespuesDe y eliminar son O(n) en el peor caso. Eliminar la cola obliga a recorrer porque en una lista simple cada nodo solo conoce al siguiente, y para mover la cola necesito el penúltimo.

Probado en pruebas/lista.js: lista vacía, único nodo, cabeza, cola, dato inexistente e insertar después de la cola.

## MiniReto 4: historiales

Totales: Lola $275.000, Toby $265.000, Mía $280.000. La última vacunación se saca con buscar: la condición anota cada vacunación y devuelve false para seguir hasta el final.

| Operación | ListaEnlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención k | O(k) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |

## MiniReto 5: la cola

```
encolar Lola, Toby, Mía:   frente -> [Lola] -> [Toby] -> [Mía] <- final
desencolar una vez:        frente -> [Toby] -> [Mía] <- final
```

Con 100.000 turnos (encolar y desencolar): la Cola tardó entre 2 y 22 ms en cinco intentos, y el arreglo con push y shift unos 735 ms.

| Operación | Cola | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado |
| Desencolar | O(1) | O(n) |
| Ver el frente | O(1) | O(1) |
| estaVacia y tamaño | O(1) | O(1) |

En la Cola todo es O(1) porque guarda referencias al frente y al final y un contador, así que nunca recorre los nodos. En el arreglo, push y leer una posición van directo.

La diferencia está en shift: al sacar el primero tiene que correr los demás. En la cola solo se mueve la referencia frente.

## MiniReto 6: urgencias

Cálculo a mano (consultas de 20 minutos)

| Orden | Mascota | Llegada | Atención | Espera | Por qué |
|---|---|---|---|---|---|
| 1 | Toby | 8:00 | 8:00 | 0 | es el único |
| 2 | Luna | 8:10 | 8:20 | 10 | urgencia antes que Max |
| 3 | Kira | 8:25 | 8:40 | 15 | urgencia |
| 4 | Rocky | 9:00 | 9:00 | 0 | urgencia que llega justo al quedar libre |
| 5 | Max | 8:05 | 9:20 | 75 | primer general en espera |
| 6 | Simón | 8:20 | 9:40 | 80 | |
| 7 | Nala | 8:40 | 10:00 | 80 | |

Promedio urgencias: (10 + 15 + 0) / 3 = 8,33 min. Generales: (0 + 75 + 80 + 80) / 4 = 58,75 min. Coincide con simulacion.js.

## MiniReto 7: deshacer y rehacer

La Pila la hice con nodos: apilar y desapilar son O(1) y reutilizo la clase Nodo.

El tope de cada pila es el elemento de la izquierda.

| Paso | Historial | Deshacer | Rehacer |
|---|---|---|---|
| agregar A | A | +A | vacía |
| agregar B | A, B | +B, +A | vacía |
| eliminar A | B | -A, +B, +A | vacía |
| deshacer | A, B | +B, +A | -A |
| deshacer | A | +A | +B, -A |
| rehacer | A, B | +B, +A | -A |
| agregar C | A, B, C | +C, +B, +A | vacía |
| rehacer | A, B, C | +C, +B, +A | vacía |

Error corregido: al deshacer una eliminación, la atención volvía al final (quedaba B, A). Ahora la acción guarda cuál iba antes y la devuelve a su sitio.

## MiniReto 8: recepción completa

En la simulación la atención de Kira se registra por error en Toby, se deshace y se registra en Kira. Quedan las siete atenciones en su historial. Con la sala vacía se muestra un aviso.

| Estructura | Principio | Uso | Operaciones principales |
|---|---|---|---|
| ListaEnlazada | secuencial | historiales | agregar O(1), buscar y eliminar O(n) |
| Cola | FIFO | sala de espera | encolar y desencolar O(1) |
| Pila | LIFO | deshacer y rehacer | apilar y desapilar O(1) |

## MiniReto 9: catálogo

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | sin subcategorías | cada subcategoría | suma |
| listarCatalogo | sin subcategorías | cada subcategoría, nivel + 1 | imprime con sangría |
| profundidad | sin subcategorías devuelve 1 | cada subcategoría | 1 + la mayor |

Con el catálogo original hay 9 servicios y 3 niveles. Al agregar Oftalmología dentro de Especializada quedan 10 y 4, sin cambiar las funciones. El servicio nuevo (Fondo de ojo) lo dejé en $160.000.

Pila de llamadas de contarServicios("Cirugías")

```
contar(Cirugías)          0 propios
  contar(Esterilización)  devuelve 2
  contar(Limpieza dental) devuelve 1
devuelve 0 + 2 + 1 = 3
```

## MiniReto 10: rutas y paquetes

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | está aquí, o no hay más ramas (null) | cada subcategoría | primer resultado |
| rutaDeServicio | está aquí, o null | cada subcategoría | antepone el nombre |
| precioPaquete | sin subcategorías | suma recursiva | descuento una sola vez |
| serviciosEnRango | sin subcategorías | cada subcategoría | junta en un arreglo |

Pruebas

| Caso | buscarServicio | rutaDeServicio |
|---|---|---|
| Consulta general (primer nivel con servicios) | $60.000 | Patitas > Consultas > Consulta general |
| Fondo de ojo (el más profundo) | $160.000 | Patitas > Consultas > Especializada > Oftalmología > Fondo de ojo |
| Peluquería (no existe) | null | null |

precioPaquete: Consultas $495.000, Oftalmología $144.000, Cirugías $702.000 y una categoría vacía $0.

Entre 80.000 y 150.000 salen cinco: Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina.

El error del descuento repetido: en Cirugías, si aplico el 10 % en cada llamada, Esterilización da 567.000 y Limpieza dental 135.000; la suma (702.000) vuelve a recibir el 10 % y queda en 631.800. Lo correcto es 780.000 - 10 % = 702.000.

## MiniReto 11: recursión sobre la lista

Las versiones recursivas dan lo mismo que las iterativas con Lola, Toby y Mía. imprimirAlReves no necesita arreglos: cada llamada espera a la siguiente antes de imprimir, así que la pila de llamadas guarda el camino de vuelta.

Con 100.000 atenciones, tamanioRecursivo lanza RangeError: Maximum call stack size exceeded. En mi prueba aguantó unos 9.300 nodos. Cada nodo deja una llamada abierta, o sea memoria O(n).

| Operación | Iterativa (tiempo / memoria) | Recursiva (tiempo / memoria) | Oficial |
|---|---|---|---|
| Tamaño | O(1) / O(1), usa el contador | O(n) / O(n) | contador |
| Costo total | O(n) / O(1) | O(n) / O(n) | iterativa |
| Buscar | O(n) / O(1) | O(n) / O(n) | iterativa |
| Imprimir al revés | necesitaría un arreglo, O(n) / O(n) | O(n) / O(n) | recursiva, solo para historiales cortos |

Las iterativas quedan como oficiales porque no se rompen con historiales largos.

## MiniReto 12: cierre

| MiniReto | Qué construí | Estructura y por qué |
|---|---|---|
| 1 | Nodo y recorrido | nodos enlazados, la base |
| 2 | ListaEnlazada | historial que crece sin moverse |
| 3 | buscar, insertar, eliminar | cambiar referencias sin correr datos |
| 4 | RegistroClinico | Map para llegar a cada mascota |
| 5 | Cola | atender en orden de llegada |
| 6 | urgencias | dos colas para la prioridad |
| 7 | deshacer y rehacer | pila, la última acción sale primero |
| 8 | simulación completa | todo integrado |
| 9 | catálogo | árbol con recursión |
| 10 | rutas y paquetes | recursión que devuelve valores |
| 11 | lista recursiva | comparar costo en memoria |
| 12 | demo, pruebas y README | entrega |
