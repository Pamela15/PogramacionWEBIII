// Ejercicio 13

function paso1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(10), 500);
  });
}

function paso2(valor) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(valor * 2), 500);
  });
}

function paso3(valor) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(valor + 5), 500);
  });
}

//Con .then()
paso1()
  .then(r1 => paso2(r1))
  .then(r2 => paso3(r2))
  .then(res => console.log('Con .then:', res))
  .catch(err => console.error(err));

//Con async/await
(async () => {
  try {
    const r1 = await paso1();
    const r2 = await paso2(r1);
    const r3 = await paso3(r2);
    console.log('Con async/await:', r3);
  } catch (e) {
    console.error(e);
  }
})();
