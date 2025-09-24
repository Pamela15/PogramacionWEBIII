// Ejercicio 1

function contarVocales(texto) {
  const t = texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '') 
    .toLowerCase();

  const vocales = { a:0, e:0, i:0, o:0, u:0 };
  for (const ch of t) {
    if (vocales.hasOwnProperty(ch)) vocales[ch]++;
  }
  return vocales;
}

// Prueba
console.log(contarVocales("euforia")); 
