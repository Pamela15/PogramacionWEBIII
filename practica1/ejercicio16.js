// Ejercicio 16

function paso1() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Paso1 completado"), 500);
  });
}

function paso2(prev) {
  return new Promise(resolve => {
    setTimeout(() => resolve(prev + " → Paso2 completado"), 500);
  });
}

function paso3(prev) {
  return new Promise(resolve => {
    setTimeout(() => resolve(prev + " → Paso3 completado"), 500);
  });
}

// Versión con promesas encadenadas
function procesoConPromesas() {
  return paso1()
    .then(r1 => paso2(r1))
    .then(r2 => paso3(r2))
    .catch(err => { throw err; });
}

// Versión con async/await
async function procesoConAsyncAwait() {
  try {
    const r1 = await paso1();
    const r2 = await paso2(r1);
    const r3 = await paso3(r2);
    return r3;
  } catch (err) {
    throw err;
  }
}

(async () => {
  try {
    const final = await procesoConAsyncAwait();
    console.log("Final:", final);
  } catch (e) {
    console.error("Error migrado:", e);
  }
})();
