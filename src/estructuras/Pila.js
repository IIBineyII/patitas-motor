const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  // O(1)
  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this._tamanio++;
  }

  // O(1)
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const datoTope = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio--;
    return datoTope;
  }

  // O(1)
  verTope() {
    return this.estaVacia() ? null : this.tope.dato;
  }

  // O(1)
  estaVacia() {
    return this._tamanio === 0;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }

  aArreglo() {
    const resultado = [];
    let actual = this.tope;
    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

module.exports = Pila;
