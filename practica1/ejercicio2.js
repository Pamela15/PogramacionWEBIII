// Ejercicio 2

function invertirFrase(oTexto) {
  const texto = String(oTexto);
  if (texto.trim().includes(' ')) {
    return texto.split(/\s+/).reverse().join(' ');
  } else {
    return texto.split('').reverse().join('');
  }
}

// Ejemplos:
console.log(invertirFrase("hola mundo"));
console.log(invertirFrase("abcd"));      
