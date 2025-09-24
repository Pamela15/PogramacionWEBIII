// Ejercicio 10
// ¿Cuándo usar un callback y cuándo una promesa?

/*
Callbacks:
- Son funciones pasadas como argumento a otra función.
- Útiles para operaciones simples o eventos (setTimeout, botones).
- Problema: cuando se anidan muchos → "Callback Hell".

Promesas:
- Representan un resultado futuro de una operación asíncrona.
- Son más fáciles de encadenar y manejar errores.
- Con async/await el código se vuelve más claro y mantenible.
*/

// Ejemplo con Callback:
function obtenerDatosCallback(cb) {
  setTimeout(() => {
    cb(null, "Datos obtenidos con callback");
  }, 1000);
}

obtenerDatosCallback((err, data) => {
  if (err) console.error("Error:", err);
  else console.log(data);
});

// Ejemplo con Promesa:
function obtenerDatosPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Datos obtenidos con promesa");
    }, 1000);
  });
}

obtenerDatosPromesa()
  .then(data => console.log(data))
  .catch(err => console.error("Error:", err));
