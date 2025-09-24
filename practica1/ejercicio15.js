// Ejercicio 15

function leerAlgoConCallback(nombre, callback) {
  setTimeout(() => {
    if (!nombre) return callback(new Error('falta nombre'));
    callback(null, `Hola ${nombre}`);
  }, 300);
}

function leerAlgoPromesa(nombre) {
  return new Promise((resolve, reject) => {
    leerAlgoConCallback(nombre, (err, res) => {
      if (err) reject(err);
      else resolve(res);
    });
  });
}

leerAlgoPromesa('Pamela')
  .then(r => console.log(r))
  .catch(e => console.error(e));
