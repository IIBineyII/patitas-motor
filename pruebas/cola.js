const assert = require("assert");
const Cola = require("../src/estructuras/Cola");

const cola = new Cola();
assert.strictEqual(cola.estaVacia(), true);
assert.strictEqual(cola.desencolar(), null);

const turnos = [
  { mascota: "Lola", tutor: "Camila", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Andrés", horaLlegada: "08:05", motivo: "Control" },
  { mascota: "Mía", tutor: "Sofía", horaLlegada: "08:10", motivo: "Revisión" },
  { mascota: "Max", tutor: "Carlos", horaLlegada: "08:15", motivo: "Piel" },
  { mascota: "Luna", tutor: "Laura", horaLlegada: "08:20", motivo: "Urgencia" },
];

for (const turno of turnos) cola.encolar(turno);
assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.verFrente().mascota, "Lola");

const salida = [];
while (!cola.estaVacia()) salida.push(cola.desencolar().mascota);
assert.deepStrictEqual(salida, ["Lola", "Toby", "Mía", "Max", "Luna"]);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.desencolar(), null);

const N = 100000;
console.time("Cola (nodos) 100k");
const cNodos = new Cola();
for (let i = 0; i < N; i++) cNodos.encolar(i);
for (let i = 0; i < N; i++) cNodos.desencolar();
console.timeEnd("Cola (nodos) 100k");

console.time("Arreglo (push + shift) 100k");
const cArr = [];
for (let i = 0; i < N; i++) cArr.push(i);
for (let i = 0; i < N; i++) cArr.shift();
console.timeEnd("Arreglo (push + shift) 100k");
