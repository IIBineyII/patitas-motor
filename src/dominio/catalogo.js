const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [{ nombre: "Fondo de ojo", precio: 160000 }],
              subcategorias: [],
            },
          ],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}[${categoria.nombre}]`);

  for (const servicio of categoria.servicios) {
    console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`);
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  if (!categoria.subcategorias || categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const p = profundidad(sub);
    if (p > maxSub) {
      maxSub = p;
    }
  }

  return 1 + maxSub;
}

function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const sub of categoria.subcategorias) {
    const rutaSub = rutaDeServicio(sub, nombre);
    if (rutaSub !== null) {
      return [categoria.nombre, ...rutaSub];
    }
  }

  return null;
}

function sumarServiciosRecursivo(categoria) {
  let suma = 0;
  for (const servicio of categoria.servicios) {
    suma += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    suma += sumarServiciosRecursivo(sub);
  }
  return suma;
}

function precioPaquete(categoria, porcentajeDescuento = 10) {
  const subtotal = sumarServiciosRecursivo(categoria);
  return subtotal * (1 - porcentajeDescuento / 100);
}

function serviciosEnRango(categoria, min, max, acumulador = []) {
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      acumulador.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias) {
    serviciosEnRango(sub, min, max, acumulador);
  }

  return acumulador;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarServiciosRecursivo,
  precioPaquete,
  serviciosEnRango,
};
