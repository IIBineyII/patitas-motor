# Patitas - motor de la clínica veterinaria (v1.0)

Maneja historiales de mascotas, la sala de espera, la corrección de errores y el catálogo de servicios, usando estructuras de datos hechas a mano.

## Cómo ejecutarlo

Se necesita Node.js (versión LTS). No hay que instalar paquetes.

```
node demo.js              # demostración completa
node pruebas/todo.js      # pruebas finales (OK / FALLA)
node src/reporte.js       # historiales y totales
node src/simulacion.js    # la mañana del sábado
```

Pruebas por tema: pruebas/nodos.js, lista.js, cola.js y editor.js.

## Qué hay

```
src/estructuras/   Nodo, ListaEnlazada, Cola, Pila
src/dominio/       RegistroClinico, Recepcion, Editor, catalogo
src/reporte.js     historiales por mascota
src/simulacion.js  atención con urgencias y deshacer
```

## Estructuras y complejidad

| Estructura | Uso en Patitas | Operaciones | Tiempo |
|---|---|---|---|
| Nodo | pieza de la lista, la cola y la pila | crear, enlazar | O(1) |
| ListaEnlazada | historial de cada mascota | agregar al inicio o al final, tamaño | O(1) |
| ListaEnlazada | historial de cada mascota | buscar, insertar después, eliminar, recorrer | O(n) |
| Cola | sala de espera (FIFO) | encolar, desencolar, verFrente | O(1) |
| Pila | deshacer y rehacer (LIFO) | apilar, desapilar, verTope | O(1) |
| Map (RegistroClinico) | encontrar el historial por nombre | get, set | O(1) en promedio |
| Árbol (catálogo) | categorías y servicios | contar, buscar, ruta, paquete, rango | O(n) |
