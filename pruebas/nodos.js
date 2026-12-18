const Nodo = require("../src/estructuras/Nodo");

const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000,
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
};

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
};

const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// Enlace manual en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

console.log("=== Historial de Lola (recorrido con while) ===");
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
  actual = actual.siguiente;
}

console.log("\n=== Costo total del historial ===");
let total = 0;
let cursor = cabeza;
while (cursor !== null) {
  total += cursor.dato.costo;
  cursor = cursor.siguiente;
}
console.log(`Total: $${total.toLocaleString("es-CO")}`);