// Ejercicio 12

function tareaA_p() { return new Promise(res => setTimeout(() => res("A"), 300)); }
function tareaB_p(prev) { return new Promise(res => setTimeout(() => res(prev+"B"), 300)); }
function tareaC_p(prev) { return new Promise(res => setTimeout(() => res(prev+"C"), 300)); }

(async function(){
  const r1 = await tareaA_p();
  const r2 = await tareaB_p(r1);
  const r3 = await tareaC_p(r2);
  console.log("Resultado async/await:", r3);
})();
