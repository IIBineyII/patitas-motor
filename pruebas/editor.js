const assert = require("assert");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: "01/05", motivo: "A - Consulta", veterinario: "Dra. Ríos", costo: 50000 };
const B = { fecha: "02/05", motivo: "B - Vacuna", veterinario: "Dra. Ríos", costo: 85000 };
const C = { fecha: "03/05", motivo: "C - Control", veterinario: "Dr. Gómez", costo: 40000 };

const resumirPila = (pila) =>
  pila.aArreglo().map((op) => `${op.tipo}(${op.atencion.motivo[0]})`);

function estadoActual(paso) {
  const hist = (registro.obtenerHistorial("Lola")?.aArreglo() || []).map((a) => a.motivo[0]);
  console.log(
    `${paso} -> Historial: [${hist.join(", ")}] | Deshacer: [${resumirPila(editor.pilaDeshacer).join(", ")}] | Rehacer: [${resumirPila(editor.pilaRehacer).join(", ")}]`
  );
}

editor.agregar("Lola", A);
estadoActual("1. agregar A");

editor.agregar("Lola", B);
estadoActual("2. agregar B");

editor.eliminar("Lola", (a) => a === A);
estadoActual("3. eliminar A");

editor.deshacer();
estadoActual("4. deshacer");

editor.deshacer();
estadoActual("5. deshacer");

editor.rehacer();
estadoActual("6. rehacer");

editor.agregar("Lola", C);
estadoActual("7. agregar C");

const resUltimoRehacer = editor.rehacer();
estadoActual("8. rehacer");

assert.strictEqual(resUltimoRehacer, null);
assert.deepStrictEqual(
  registro.obtenerHistorial("Lola").aArreglo().map((a) => a.motivo[0]),
  ["A", "B", "C"]
);
console.log("¡Secuencia de 8 pasos verificada con éxito!");
