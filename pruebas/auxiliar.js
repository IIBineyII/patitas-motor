const assert = require('node:assert/strict');

// Comprueba tanto el contenido como las referencias internas de la lista.
function comprobarLista(lista, esperados) {
    assert.deepEqual(lista.aArreglo(), esperados);
    assert.equal(lista.obtenerTamanio(), esperados.length);
    assert.equal(lista.tamanio, esperados.length);
    assert.equal(lista.estaVacia(), esperados.length === 0);
    if (esperados.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
        return;
    }
    assert.deepEqual(lista.cabeza.dato, esperados[0]);
    let actual = lista.cabeza;
    let ultimo = null;
    let cantidad = 0;
    while (actual !== null) {
        cantidad++;
        assert.ok(cantidad <= esperados.length, 'Posible ciclo o nodos de más');
        ultimo = actual;
        actual = actual.siguiente;
    }
    assert.equal(cantidad, esperados.length);
    assert.equal(lista.cola, ultimo);
    assert.equal(lista.cola.siguiente, null);
    if (esperados.length === 1) assert.equal(lista.cabeza, lista.cola);
}
module.exports = comprobarLista;
