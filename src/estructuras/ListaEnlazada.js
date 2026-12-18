const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  // O(1): agrega al final sin recorrer la lista
  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamanio++;
  }

  // O(1): agrega al inicio sin recorrer la lista
  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamanio++;
  }

  // O(n): ejecuta callback por cada dato
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n): devuelve los datos en un arreglo
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  // O(n): devuelve el primer dato que cumpla la condición o null
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // O(n) en peor caso: inserta después del primer nodo que cumpla la condición
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        if (actual === this.cola) {
          this.cola = nuevoNodo;
        }

        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  // O(n): elimina el primer nodo que cumpla la condición y devuelve el dato eliminado
  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const datoEliminado = actual.dato;

        if (anterior === null) {
          this.cabeza = actual.siguiente;
          if (actual === this.cola) {
            this.cola = null;
          }
        } else {
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }

        this.tamanio--;
        return datoEliminado;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  // --- MiniReto 11: Métodos recursivos ---

  _tamanioNodo(nodo) {
    if (nodo === null) return 0;
    return 1 + this._tamanioNodo(nodo.siguiente);
  }

  tamanioRecursivo() {
    return this._tamanioNodo(this.cabeza);
  }

  _costoTotalNodo(nodo) {
    if (nodo === null) return 0;
    const costoActual = typeof nodo.dato?.costo === "number" ? nodo.dato.costo : 0;
    return costoActual + this._costoTotalNodo(nodo.siguiente);
  }

  costoTotalRecursivo() {
    return this._costoTotalNodo(this.cabeza);
  }

  _buscarNodo(nodo, condicion) {
    if (nodo === null) return null;
    if (condicion(nodo.dato)) return nodo.dato;
    return this._buscarNodo(nodo.siguiente, condicion);
  }

  buscarRecursivo(condicion) {
    return this._buscarNodo(this.cabeza, condicion);
  }

  _imprimirAlRevesNodo(nodo, formatter) {
    if (nodo === null) return;
    this._imprimirAlRevesNodo(nodo.siguiente, formatter);
    if (typeof formatter === "function") {
      formatter(nodo.dato);
    } else {
      console.log(nodo.dato);
    }
  }

  imprimirAlReves(formatter) {
    this._imprimirAlRevesNodo(this.cabeza, formatter);
  }
}

module.exports = ListaEnlazada;
