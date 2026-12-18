const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this._tamanio = 0;
  }

  // O(1): agrega al final de la cola
  encolar(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nuevoNodo;
      this.final = nuevoNodo;
    } else {
      this.final.siguiente = nuevoNodo;
      this.final = nuevoNodo;
    }

    this._tamanio++;
  }

  // O(1): saca y devuelve el dato del frente; si está vacía devuelve null
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const datoFrente = this.frente.dato;
    this.frente = this.frente.siguiente;
    this._tamanio--;

    if (this.frente === null) {
      this.final = null;
    }

    return datoFrente;
  }

  // O(1): consulta el frente sin removerlo
  verFrente() {
    return this.estaVacia() ? null : this.frente.dato;
  }

  // O(1)
  estaVacia() {
    return this._tamanio === 0;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }
}

module.exports = Cola;