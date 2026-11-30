# Bitácora — Patitas motor

# Día 1

## MiniReto 1 — Nodos y referencias

### Plan y diagrama

Cada nodo guarda una atención y una referencia al siguiente. La cabeza permite comenzar el recorrido.

```text
cabeza
  |
  v
[02/02 | siguiente] --> [15/03 | siguiente] --> [20/05 | null]
```

Se crearon tres objetos Nodo para Lola, enlazados cronológicamente. El primer while imprime las atenciones; el segundo reinicia actual en cabeza y acumula los costos.

| Atención | Costo | Acumulado |
|---|---:|---:|
| Vacunación | 85000 | 85000 |
| Control de peso | 40000 | 125000 |
| Limpieza dental | 150000 | 275000 |

### Enlace perdido

```text
cabeza --> [02/02 | null]    [15/03] --> [20/05 | null]
```

Al asignar null a primero.siguiente, el recorrido desde cabeza solo visita la primera atención. Los otros nodos siguen existiendo mientras haya referencias a ellos, pero no son alcanzables desde cabeza. Se restaura el enlace al terminar la prueba.

### Qué aprendí

Aprendí a conectar objetos mediante referencias y recorrerlos sin utilizar índices.

## MiniReto 2 — Lista enlazada e inserciones

### Plan de referencias antes de implementar

```text
Agregar al final
Vacía:       cabeza = cola = null  -->  cabeza = cola --> [A | null]
Un nodo:     cabeza = cola --> [A] --> null
             cabeza --> [A] --> [B] --> null; cola = B
Varios:      cabeza --> [A] --> [B] --> null; cola = B
             cabeza --> [A] --> [B] --> [C] --> null; cola = C

Agregar al inicio
Vacía:       cabeza = cola = null  -->  cabeza = cola --> [C | null]
Un nodo:     cabeza = cola --> [C] --> null
             cabeza --> [B] --> [C] --> null; cola = C
Varios:      cabeza --> [B] --> [C] --> null; cola = C
             cabeza --> [A] --> [B] --> [C] --> null; cola = C
```

En ambos métodos se crea un nodo y se incrementa tamanio. Si la lista estaba vacía, cabeza y cola apuntan al mismo nodo. Al insertar al inicio de una lista no vacía, primero se guarda el enlace hacia la cabeza anterior y después se cambia la cabeza. Al insertar al final, primero se enlaza la cola anterior y después se cambia la cola. No se recorren los nodos.

### Complejidad

| Método | Tiempo | Memoria adicional | Motivo |
|---|---|---|---|
| agregarAlFinal | O(1) | O(1) | Usa la referencia cola |
| agregarAlInicio | O(1) | O(1) | Usa la referencia cabeza |
| recorrer | O(n) | O(1) | Visita cada nodo; no incluye costo del callback |
| aArreglo | O(n) | O(n) | Guarda n datos en un arreglo |
| estaVacia | O(1) | O(1) | Consulta tamanio |
| obtenerTamanio | O(1) | O(1) | Devuelve tamanio |

### Pruebas

`node pruebas/lista.js`: los seis casos pasan. Se comprueba el orden, la cantidad real de nodos, la identidad de la cola, su enlace null y la coincidencia de cabeza y cola cuando hay un único nodo.

### Qué aprendí

Aprendí que guardar la cabeza y la cola permite insertar al principio y al final sin recorrer el historial.

## MiniReto 3 — Búsqueda, inserción y eliminación

### Plan de eliminación

```text
Cabeza:     cabeza --> A --> B --> C --> null
            cabeza --------> B --> C --> null
Intermedio: cabeza --> A --> B --> C --> null
            cabeza --> A --------> C --> null
Cola:       cabeza --> A --> B --> C --> null; cola = C
            cabeza --> A --> B --> null; cola = B
Único:      cabeza = cola --> A --> null
            cabeza = cola = null
```

Se conserva anterior para conectar su siguiente con el sucesor del nodo eliminado. Si anterior es null, cambia la cabeza. Si se elimina la cola, la cola pasa a ser anterior. Si era el único nodo, ambas referencias quedan en null. El tamaño solo cambia si se encuentra una coincidencia.

| Operación | Mejor caso | Peor caso | Memoria adicional |
|---|---|---|---|
| buscar | O(1) | O(n) | O(1) |
| insertarDespuesDe | O(1) | O(n) | O(1) |
| eliminar | O(1) | O(n) | O(1) |

Eliminar la cola requiere encontrar su predecesor: la cola conoce su siguiente, pero no su anterior. La búsqueda parte de la cabeza. Insertar después de encontrar el nodo cuesta O(1), pero localizarlo puede costar O(n).

### Pruebas

`node pruebas/correcciones.js`: pasan los seis casos solicitados y las pruebas adicionales de nodo intermedio, búsqueda, inserción inexistente y duplicados. Se comprueban referencias, orden y tamaño después de cada modificación. Se devuelve null al buscar o eliminar un dato inexistente; insertar devuelve false cuando no encuentra la condición y true cuando inserta.

### Qué aprendí

Aprendí a modificar referencias sin perder el resto de la cadena y a revisar los casos especiales de cabeza y cola.

## MiniReto 4 — Registro clínico v0.1

Se usa un Map para asociar cada nombre con una ListaEnlazada. Se cargan los ocho registros de la muestra en orden cronológico por mascota. El costo cero de Mía se conserva como atención válida. Las fechas no incluyen año, por lo que no se inventa uno. El método registrarAtencion agrega al final y presupone que llegan en orden cronológico.

La última vacunación se obtiene utilizando buscar con un callback que conserva la última coincidencia y devuelve false para continuar el recorrido. Así no se confunde la primera vacunación con la última cuando hay varias.

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

### Lista enlazada frente a arreglo

| Operación | Lista enlazada con cabeza y cola | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado (push) |
| Agregar al inicio | O(1) | O(n) (unshift) |
| Acceder al elemento k | O(n) peor caso, O(k) recorrido | O(1) |
| Buscar por condición | O(n) | O(n) |
| Eliminar el primero | O(1) si ya se conoce la cabeza | O(n) (shift) |

El registro usa composición: un RegistroClinico contiene listas, y cada lista contiene nodos. El Map permite localizar un historial en tiempo esperado O(1). El reporte recorre cada atención y la búsqueda de vacunación vuelve a recorrer cada historial: el tiempo total es lineal respecto al número de atenciones, más el número de mascotas.

### Qué aprendí

Aprendí a combinar clases para construir un registro de pacientes y a elegir una estructura según las operaciones que necesito.
