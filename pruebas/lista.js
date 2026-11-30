const ListaEnlazada = require('../src/ListaEnlazada');
const comprobarLista = require('./auxiliar');

const final = new ListaEnlazada();
comprobarLista(final, []);
final.agregarAlFinal('A');
comprobarLista(final, ['A']);
console.log('OK: agregar al final de lista vacía');
final.agregarAlFinal('B');
comprobarLista(final, ['A', 'B']);
console.log('OK: agregar al final de lista con un nodo');
final.agregarAlFinal('C');
comprobarLista(final, ['A', 'B', 'C']);
console.log('OK: agregar al final de lista con varios nodos');

const inicio = new ListaEnlazada();
comprobarLista(inicio, []);
inicio.agregarAlInicio('C');
comprobarLista(inicio, ['C']);
console.log('OK: agregar al inicio de lista vacía');
inicio.agregarAlInicio('B');
comprobarLista(inicio, ['B', 'C']);
console.log('OK: agregar al inicio de lista con un nodo');
inicio.agregarAlInicio('A');
comprobarLista(inicio, ['A', 'B', 'C']);
console.log('OK: agregar al inicio de lista con varios nodos');
