const ListaEnlazada = require('./ListaEnlazada');

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    ultimaVacunacion(mascota) {
        const historial = this.obtenerHistorial(mascota);
        if (historial === null) return null;
        // El historial se carga cronológicamente. Buscar desde el inicio
        // y recordar la última coincidencia sin crear arreglos.
        let ultima = null;
        historial.buscar(atencion => {
            if (atencion.motivo.toLowerCase().includes('vacunación')) {
                ultima = atencion;
            }
            return false; // Continuar hasta el final para hallar la última.
        });
        return ultima;
    }
}
module.exports = RegistroClinico;
