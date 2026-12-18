const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    const lista = this.historiales.get(mascota);
    lista.agregarAlFinal(atencion);
  }

  listarMascotas() {
    return Array.from(this.historiales.keys());
  }
}

module.exports = RegistroClinico;
