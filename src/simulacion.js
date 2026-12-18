const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

function aMinutos(horaStr) {
  const [h, m] = horaStr.split(":").map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const llegadasSabado = [
  { hora: "08:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dr. Gómez", costo: 60000 },
  { hora: "08:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dr. Gómez", costo: 55000 },
  { hora: "08:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 180000 },
  { hora: "08:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 30000 },
  { hora: "08:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 140000 },
  { hora: "08:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 45000 },
  { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 210000 },
].map((t) => ({ ...t, minLlegada: aMinutos(t.hora) }));

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

if (recepcion.llamarSiguiente() === null) {
  console.log("[Aviso Recepción] Sala vacía: no hay pacientes esperando al inicio.\n");
}

const DURACION_CONSULTA = 20;
let indiceLlegada = 0;
let consultorioLibreEn = llegadasSabado[0].minLlegada;
let reloj = llegadasSabado[0].minLlegada;

const atendidos = [];
let sumaEsperaUrgencias = 0;
let cantUrgencias = 0;
let sumaEsperaGenerales = 0;
let cantGenerales = 0;

while (indiceLlegada < llegadasSabado.length || recepcion.hayEsperando()) {
  while (
    indiceLlegada < llegadasSabado.length &&
    llegadasSabado[indiceLlegada].minLlegada <= reloj
  ) {
    recepcion.registrarLlegada(llegadasSabado[indiceLlegada]);
    indiceLlegada++;
  }

  if (reloj >= consultorioLibreEn && recepcion.hayEsperando()) {
    const paciente = recepcion.llamarSiguiente();
    const inicioAtencion = reloj;
    const finAtencion = inicioAtencion + DURACION_CONSULTA;
    const espera = inicioAtencion - paciente.minLlegada;

    consultorioLibreEn = finAtencion;

    if (paciente.tipo === "Urgencia") {
      sumaEsperaUrgencias += espera;
      cantUrgencias++;
    } else {
      sumaEsperaGenerales += espera;
      cantGenerales++;
    }

    const atencionObj = {
      fecha: "Sábado",
      hora: aHora(inicioAtencion),
      motivo: paciente.motivo,
      veterinario: paciente.veterinario,
      costo: paciente.costo,
    };

    if (paciente.mascota === "Kira") {
      console.log("[Error digitación] Atención de Kira registrada por error en Toby.");
      editor.agregar("Toby", atencionObj);
      console.log("[Corrección] Deshaciendo error y registrando en Kira...");
      editor.deshacer();
      editor.agregar("Kira", atencionObj);
    } else {
      editor.agregar(paciente.mascota, atencionObj);
    }

    atendidos.push({
      mascota: paciente.mascota,
      tipo: paciente.tipo,
      llegada: paciente.hora,
      atencion: aHora(inicioAtencion),
      espera,
    });
  }

  const proximaLlegada =
    indiceLlegada < llegadasSabado.length ? llegadasSabado[indiceLlegada].minLlegada : Infinity;

  if (recepcion.hayEsperando()) {
    reloj = Math.min(consultorioLibreEn, proximaLlegada);
  } else if (proximaLlegada !== Infinity) {
    reloj = Math.max(consultorioLibreEn, proximaLlegada);
  }
}

if (recepcion.llamarSiguiente() === null) {
  console.log("\n[Aviso Recepción] Sala vacía al finalizar la simulación.");
}

console.log("\n=========================================================");
console.log("     REPORTE DE ATENCIÓN MATUTINA — PATITAS v0.2");
console.log("=========================================================");
console.log("Orden | Mascota | Tipo     | Llegada | Atención | Espera");
console.log("---------------------------------------------------------");
atendidos.forEach((a, idx) => {
  console.log(
    `${String(idx + 1).padEnd(5)} | ${a.mascota.padEnd(7)} | ${a.tipo.padEnd(8)} | ${a.llegada.padEnd(7)} | ${a.atencion.padEnd(8)} | ${a.espera} min`
  );
});
console.log("---------------------------------------------------------");
console.log(`Espera promedio Urgencias: ${(sumaEsperaUrgencias / cantUrgencias).toFixed(2)} min`);
console.log(`Espera promedio Generales: ${(sumaEsperaGenerales / cantGenerales).toFixed(2)} min`);
console.log("=========================================================\n");

console.log("=========================================================");
console.log("      HISTORIALES ACTUALIZADOS EN REGISTRO CLÍNICO");
console.log("=========================================================");
for (const mascota of registro.listarMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  console.log(`\nPaciente: ${mascota} (Total atenciones: ${historial.obtenerTamanio()})`);
  historial.recorrer((at) => {
    console.log(
      `  • [${at.hora}] ${at.motivo} | ${at.veterinario} | $${at.costo.toLocaleString("es-CO")}`
    );
  });
}
