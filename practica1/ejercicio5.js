// Ejercicio 5

function esPalindromo(s) {
  const limpio = s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '') 
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const rev = limpio.split('').reverse().join('');
  return limpio === rev;
}

console.log(esPalindromo("oruro")); 
console.log(esPalindromo("hola"));
