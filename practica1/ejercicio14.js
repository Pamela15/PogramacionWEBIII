// Ejercicio 14

function obtenerDatosPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("datos"), 400);
  });
}

function obtenerDatosCallback(cb) {
  obtenerDatosPromesa()
    .then(result => cb(null, result))
    .catch(err => cb(err));
}

obtenerDatosCallback((err, data) => {
  if (err) return console.error('Error:', err);
  console.log('Callback recibió:', data);
});
