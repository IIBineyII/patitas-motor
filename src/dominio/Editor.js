const Pila = require("../estructuras/Pila");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: "AGREGAR",
      mascota,
      atencion,
    });
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const lista = this.registro.obtenerHistorial(mascota);
    if (!lista) return null;

    // Guarda qué atención iba antes, para poder devolverla a su lugar al deshacer
    let anterior = null;
    let encontrada = false;
    lista.recorrer((a) => {
      if (encontrada) return;
      if (condicion(a)) encontrada = true;
      else anterior = a;
    });

    const eliminada = lista.eliminar(condicion);
    if (!eliminada) return null;

    this.pilaDeshacer.apilar({
      tipo: "ELIMINAR",
      mascota,
      atencion: eliminada,
      anterior,
    });
    this.pilaRehacer = new Pila();
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaDeshacer.desapilar();
    const lista = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === "AGREGAR") {
      lista.eliminar((a) => a === accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      if (accion.anterior === null) {
        lista.agregarAlInicio(accion.atencion);
      } else {
        lista.insertarDespuesDe((a) => a === accion.anterior, accion.atencion);
      }
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === "AGREGAR") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      const lista = this.registro.obtenerHistorial(accion.mascota);
      if (lista) {
        lista.eliminar((a) => a === accion.atencion);
      }
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;
