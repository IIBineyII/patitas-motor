const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function verificarEstado(lista, datosEsperados, desc) {
  assert.deepStrictEqual(lista.aArreglo(), datosEsperados, `Falló arreglo en: ${desc}`);
  assert.strictEqual(lista.obtenerTamanio(), datosEsperados.length, `Falló tamaño en: ${desc}`);

  if (datosEsperados.length === 0) {
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
  } else {
    assert.strictEqual(lista.cabeza.dato, datosEsperados[0]);
    assert.strictEqual(lista.cola.dato, datosEsperados[datosEsperados.length - 1]);
    assert.strictEqual(lista.cola.siguiente, null);
  }
}

const l1 = new ListaEnlazada();
verificarEstado(l1, [], "Lista vacía");
l1.agregarAlFinal("A");
assert.strictEqual(l1.cabeza, l1.cola);
verificarEstado(l1, ["A"], "Final en vacía");
l1.agregarAlFinal("B");
verificarEstado(l1, ["A", "B"], "Final con 1 nodo");
l1.agregarAlFinal("C");
verificarEstado(l1, ["A", "B", "C"], "Final con varios");

const l2 = new ListaEnlazada();
l2.agregarAlInicio("X");
assert.strictEqual(l2.cabeza, l2.cola);
verificarEstado(l2, ["X"], "Inicio en vacía");
l2.agregarAlInicio("Y");
verificarEstado(l2, ["Y", "X"], "Inicio con 1 nodo");
l2.agregarAlInicio("Z");
verificarEstado(l2, ["Z", "Y", "X"], "Inicio con varios");

const l3 = new ListaEnlazada();
assert.strictEqual(l3.eliminar((x) => x === "A"), null);
l3.agregarAlFinal("Solo");
assert.strictEqual(l3.eliminar((x) => x === "Solo"), "Solo");
verificarEstado(l3, [], "Eliminar único nodo");

l3.agregarAlFinal("10");
l3.agregarAlFinal("20");
l3.agregarAlFinal("30");
assert.strictEqual(l3.insertarDespuesDe((x) => x === "30", "40"), true);
assert.strictEqual(l3.insertarDespuesDe((x) => x === "20", "25"), true);
verificarEstado(l3, ["10", "20", "25", "30", "40"], "Inserciones");

assert.strictEqual(l3.eliminar((x) => x === "10"), "10");
assert.strictEqual(l3.eliminar((x) => x === "25"), "25");
assert.strictEqual(l3.eliminar((x) => x === "40"), "40");
assert.strictEqual(l3.eliminar((x) => x === "999"), null);
verificarEstado(l3, ["20", "30"], "Eliminaciones");

console.log("Pruebas de ListaEnlazada OK");
