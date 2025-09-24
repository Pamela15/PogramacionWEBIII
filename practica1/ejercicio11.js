// Ejercicio 11
function paso1() {
  return new Promise(res => setTimeout(() => res("resultado1"), 500));
}
function paso2(prev) {
  return new Promise(res => setTimeout(() => res(prev + " -> resultado2"), 500));
}
function paso3(prev) {
  return new Promise(res => setTimeout(() => res(prev + " -> resultado3"), 500));
}

paso1()
  .then(r1 => paso2(r1))
  .then(r2 => paso3(r2))
  .then(final => console.log("Cadena completada:", final));
