const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

const datosIniciales = [
  { mascota: "Lola", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Lola", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { mascota: "Lola", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
  { mascota: "Toby", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
  { mascota: "Toby", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
  { mascota: "Toby", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Mía", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
  { mascota: "Mía", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 },
];

for (const item of datosIniciales) {
  registro.registrarAtencion(item.mascota, {
    fecha: item.fecha,
    motivo: item.motivo,
    veterinario: item.veterinario,
    costo: item.costo,
  });
}

console.log("========================================");
console.log("       REPORTE CLÍNICO PATITAS v0.1");
console.log("========================================\n");

for (const mascota of registro.listarMascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  let costoTotal = 0;
  let ultimaVacunacion = null;

  console.log(`Mascota: ${mascota}`);
  console.log(`Número de atenciones: ${lista.obtenerTamanio()}`);
  console.log("Historial:");

  lista.recorrer((atencion) => {
    costoTotal += atencion.costo;
    console.log(
      `  - [${atencion.fecha}] ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`
    );
  });

  // La condición devuelve false para que buscar llegue al final y quede la más reciente
  lista.buscar((a) => {
    if (a.motivo.toLowerCase().includes("vacunación")) {
      ultimaVacunacion = a;
    }
    return false;
  });
  const textoUltimaVacunacion =
    ultimaVacunacion
      ? `${ultimaVacunacion.fecha} (${ultimaVacunacion.motivo})`
      : "sin registro";

  console.log(`Última vacunación: ${textoUltimaVacunacion}`);
  console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);
  console.log("----------------------------------------\n");
}
