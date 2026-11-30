const assert = require('node:assert/strict');
const RegistroClinico = require('../src/RegistroClinico');
const datos = require('../src/datos');
const registro = new RegistroClinico();
for (const { mascota, ...atencion } of datos) registro.registrarAtencion(mascota, atencion);
for (const [mascota, cantidad, esperado, fecha] of [
    ['Lola', 3, 275000, '02/02'], ['Toby', 3, 265000, '05/04'], ['Mía', 2, 280000, null]
]) {
    const historial = registro.obtenerHistorial(mascota);
    let total = 0;
    historial.recorrer(a => { total += a.costo; });
    assert.equal(historial.obtenerTamanio(), cantidad);
    assert.equal(total, esperado);
    const vacuna = registro.ultimaVacunacion(mascota);
    assert.equal(vacuna ? vacuna.fecha : null, fecha);
    console.log(`OK: ${mascota}`);
}
registro.registrarAtencion('Lola', { fecha: '01/12', motivo: 'Vacunación de refuerzo', veterinario: 'Dra. Ríos', costo: 50000 });
assert.equal(registro.ultimaVacunacion('Lola').fecha, '01/12');
assert.equal(registro.ultimaVacunacion('Desconocida'), null);
console.log('OK: vacunaciones múltiples y mascota inexistente');
