const RegistroClinico = require('./RegistroClinico');
const datos = require('./datos');
const registro = new RegistroClinico();
for (const { mascota, ...atencion } of datos) {
    registro.registrarAtencion(mascota, atencion);
}
const pesos = valor => `$${valor.toLocaleString('es-CO')}`;
console.log('PATITAS — HISTORIALES CLÍNICOS v0.1');
for (const [mascota, historial] of registro.historiales) {
    console.log(`\n${mascota}`);
    let total = 0;
    historial.recorrer(atencion => {
        console.log(`${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${pesos(atencion.costo)}`);
        total += atencion.costo;
    });
    console.log(`Atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${pesos(total)}`);
    const vacuna = registro.ultimaVacunacion(mascota);
    console.log(`Última vacunación: ${vacuna ? vacuna.fecha : 'sin registro'}`);
}
