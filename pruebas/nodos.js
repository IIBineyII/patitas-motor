const Nodo = require('../src/Nodo');
const assert = require('node:assert/strict');
const primero = new Nodo({ fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
const segundo = new Nodo({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
const tercero = new Nodo({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });
primero.siguiente = segundo;
segundo.siguiente = tercero;
const cabeza = primero;
console.log('Lola — gata de 4 años');
let actual = cabeza;
let cantidad = 0;
while (actual !== null) {
    console.log(actual.dato);
    cantidad++;
    actual = actual.siguiente;
}
assert.equal(cantidad, 3);
let total = 0;
actual = cabeza;
while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`Costo total: $${total.toLocaleString('es-CO')}`);
assert.equal(total, 275000);
// Experimento: romper el primer enlace y restaurarlo después.
primero.siguiente = null;
actual = cabeza;
cantidad = 0;
while (actual !== null) {
    console.log('Al perder el enlace:', actual.dato.motivo);
    cantidad++;
    actual = actual.siguiente;
}
assert.equal(cantidad, 1);
primero.siguiente = segundo;
console.log('OK: recorrido, total y enlace perdido');




