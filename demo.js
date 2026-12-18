const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");
const Recepcion = require("./src/dominio/Recepcion");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");

console.log("==================================================");
console.log("          DEMOSTRACIÓN MOTOR PATITAS v1.0");
console.log("==================================================\n");

// 1. Catálogo de servicios con su jerarquía
console.log("1) CATÁLOGO DE SERVICIOS CON SU JERARQUÍA");
listarCatalogo(catalogo);
console.log();

// 2. Simulación de la mañana con urgencias
console.log("2) SIMULACIÓN DE LA MAÑANA CON URGENCIAS");
const llegadas = [
  { hora: "08:00", min: 480, mascota: "Toby", tipo: "General", motivo: "Control de vacunas", vet: "Dr. Gómez", costo: 60000 },
  { hora: "08:05", min: 485, mascota: "Max", tipo: "General", motivo: "Revisión de piel", vet: "Dr. Gómez", costo: 55000 },
  { hora: "08:10", min: 490, mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", vet: "Dra. Ríos", costo: 180000 },
  { hora: "08:20", min: 500, mascota: "Simón", tipo: "General", motivo: "Corte de uñas", vet: "Dr. Gómez", costo: 30000 },
  { hora: "08:25", min: 505, mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", vet: "Dra. Ríos", costo: 140000 },
  { hora: "08:40", min: 520, mascota: "Nala", tipo: "General", motivo: "Desparasitación", vet: "Dr. Gómez", costo: 45000 },
  { hora: "09:00", min: 540, mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", vet: "Dra. Ríos", costo: 210000 },
];

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

let idx = 0;
let reloj = llegadas[0].min;
let libreEn = llegadas[0].min;
const ordenAtencion = [];

while (idx < llegadas.length || recepcion.hayEsperando()) {
  while (idx < llegadas.length && llegadas[idx].min <= reloj) {
    recepcion.registrarLlegada(llegadas[idx]);
    idx++;
  }

  if (reloj >= libreEn && recepcion.hayEsperando()) {
    const pac = recepcion.llamarSiguiente();
    const espera = reloj - pac.min;
    libreEn = reloj + 20;
    ordenAtencion.push(`${pac.mascota} (${pac.tipo}, espera ${espera}m)`);
    editor.agregar(pac.mascota, {
      fecha: "Sábado",
      motivo: pac.motivo,
      veterinario: pac.vet,
      costo: pac.costo,
    });
  }

  const prox = idx < llegadas.length ? llegadas[idx].min : Infinity;
  if (recepcion.hayEsperando()) {
    reloj = Math.min(libreEn, prox);
  } else if (prox !== Infinity) {
    reloj = Math.max(libreEn, prox);
  }
}
console.log("Orden de atención:", ordenAtencion.join(" -> "));
console.log();

// 3. Corrección con deshacer y rehacer
console.log("3) CORRECCIÓN CON DESHACER Y REHACER");
const atencionError = { fecha: "Sábado", motivo: "Revisión extra", veterinario: "Dr. Gómez", costo: 35000 };
editor.agregar("Max", atencionError);
console.log("Tras registrar por error en Max -> tamaño historial Max:", registro.obtenerHistorial("Max").obtenerTamanio());
editor.deshacer();
console.log("Tras deshacer() -> tamaño historial Max:", registro.obtenerHistorial("Max").obtenerTamanio());
editor.rehacer();
console.log("Tras rehacer() -> tamaño historial Max:", registro.obtenerHistorial("Max").obtenerTamanio());
editor.deshacer();
console.log("Tras deshacer() final para dejar limpio -> tamaño historial Max:", registro.obtenerHistorial("Max").obtenerTamanio());
console.log();

// 4. Historiales finales
console.log("4) HISTORIALES FINALES");
for (const mascota of registro.listarMascotas()) {
  const hist = registro.obtenerHistorial(mascota);
  console.log(`- ${mascota} (${hist.obtenerTamanio()} atenciones):`);
  hist.recorrer((a) => console.log(`    * ${a.motivo} ($${a.costo.toLocaleString("es-CO")})`));
}
console.log();

// 5. Búsqueda de servicio, ruta y precio de paquete
console.log("5) BÚSQUEDA DE SERVICIO, RUTA Y PRECIO DE PAQUETE");
const srv = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const paqueteCirugias = precioPaquete(cirugias, 10);
console.log("Servicio 'Gata':", srv);
console.log("Ruta 'Gata':", ruta ? ruta.join(" > ") : "No encontrada");
console.log("Precio paquete 'Cirugías' (10% desc.):", `$${paqueteCirugias.toLocaleString("es-CO")}`);
