// Ejercicio 4

function mayorYmenor(arr) {
  let mayor = arr[0], menor = arr[0];
  for (const n of arr) {
    if (n > mayor) mayor = n;
    if (n < menor) menor = n;
  }
  return { mayor, menor };
}

console.log(mayorYmenor([3,1,5,4,2]));
