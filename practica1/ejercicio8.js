// Ejercicio 8

function ejecutarDespues2s(callback) {
  setTimeout(() => {
    if (typeof callback === 'function') callback();
  }, 2000);
}

ejecutarDespues2s(() => console.log('Callback ejecutado después de 2 segundos'));
