const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

let fallas = 0;

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    | ${nombre}`);
  } catch (err) {
    fallas++;
    console.log(`FALLA | ${nombre} -> ${err.message}`);
  }
}

function assertEq(actual, esperado, msg = "") {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(esperado);
  if (a !== e) {
    throw new Error(`${msg} Esperado ${e}, obtenido ${a}`);
  }
}

probar("Nodo: creación y enlace", () => {
  const n1 = new Nodo({ id: 1 });
  const n2 = new Nodo({ id: 2 });
  n1.siguiente = n2;
  assertEq(n1.dato.id, 1);
  assertEq(n1.siguiente.dato.id, 2);
  assertEq(n2.siguiente, null);
});

probar("ListaEnlazada: inserción O(1), buscar y eliminar casos borde", () => {
  const l = new ListaEnlazada();
  assertEq(l.eliminar(() => true), null);
  l.agregarAlFinal(10);
  l.agregarAlInicio(5);
  l.agregarAlFinal(20);
  assertEq(l.aArreglo(), [5, 10, 20]);
  assertEq(l.buscar((x) => x === 10), 10);
  assertEq(l.eliminar((x) => x === 5), 5);
  assertEq(l.eliminar((x) => x === 20), 20);
  assertEq(l.aArreglo(), [10]);
  assertEq(l.tamanioRecursivo(), 1);
});

probar("Cola: FIFO y desencolar en vacía", () => {
  const c = new Cola();
  assertEq(c.desencolar(), null);
  c.encolar("A");
  c.encolar("B");
  assertEq(c.verFrente(), "A");
  assertEq(c.desencolar(), "A");
  assertEq(c.desencolar(), "B");
  assertEq(c.desencolar(), null);
  assertEq(c.frente, null);
  assertEq(c.final, null);
});

probar("Pila: LIFO y caso vacía", () => {
  const p = new Pila();
  assertEq(p.desapilar(), null);
  p.apilar(1);
  p.apilar(2);
  assertEq(p.verTope(), 2);
  assertEq(p.desapilar(), 2);
  assertEq(p.desapilar(), 1);
});

probar("Recepcion: urgencias antes que generales", () => {
  const r = new Recepcion();
  assertEq(r.llamarSiguiente(), null);
  r.registrarLlegada({ mascota: "Toby", tipo: "General" });
  r.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
  assertEq(r.llamarSiguiente().mascota, "Luna");
  assertEq(r.llamarSiguiente().mascota, "Toby");
});

probar("Editor: deshacer, rehacer y limpieza al agregar nuevo", () => {
  const reg = new RegistroClinico();
  const ed = new Editor(reg);
  ed.agregar("Lola", { motivo: "A", costo: 10 });
  ed.agregar("Lola", { motivo: "B", costo: 20 });
  ed.deshacer();
  assertEq(reg.obtenerHistorial("Lola").aArreglo().map((x) => x.motivo), ["A"]);
  ed.rehacer();
  assertEq(reg.obtenerHistorial("Lola").aArreglo().map((x) => x.motivo), ["A", "B"]);
  ed.agregar("Lola", { motivo: "C", costo: 30 });
  assertEq(ed.rehacer(), null);
});

probar("Catalogo: conteo, profundidad, rutas, paquetes y rango", () => {
  assertEq(contarServicios(catalogo) >= 9, true);
  assertEq(profundidad(catalogo) >= 3, true);
  assertEq(buscarServicio(catalogo, "Inexistente"), null);
  assertEq(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
  assertEq(rutaDeServicio(catalogo, "Peluquería"), null);
  const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
  assertEq(precioPaquete(cirugias, 10), 702000);
  const rango = serviciosEnRango(catalogo, 80000, 150000);
  assertEq(rango.length >= 5, true);
});

console.log(`\nResumen: ${fallas === 0 ? "TODAS LAS PRUEBAS OK" : `${fallas} FALLA(S)`}`);
process.exit(fallas === 0 ? 0 : 1);
