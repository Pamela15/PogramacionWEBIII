// Ejercicio 9

function promesa3Segundos() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Éxito después de 3 segundos");
    }, 3000);
  });
}

promesa3Segundos().then(msg => console.log(msg));
