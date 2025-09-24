// Ejercicio 3

function separarParesImpares(arr) {
  const pares = [];
  const impares = [];
  for (const n of arr) {
    if (n % 2 === 0) pares.push(n);
    else impares.push(n);
  }
  return { pares, impares };
}

console.log(separarParesImpares([1,2,3,4,5]));
