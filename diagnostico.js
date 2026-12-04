//DIAGNÓSTICO 1

// function exibirNumero(valor) {
//   return valor.toFixed(0);
// }

// try {
//   console.log(exibirNumero("5"));
// } catch (erro) {
// }

//DIAGNÓSTICO 2

// function exibirNumero(valor) {
//   return valor.toFixed(0);
// }

// try {
//   console.log(exibirNumero("5"));
// } catch (erro) {
//   console.error(erro);
// }

//DIAGNÓSTICO 3

function exibirNumero(valor) {
  console.log(typeof valor);
  return valor.toFixed(0);
}

try {
  console.log(exibirNumero("5"));
} catch (erro) {
  console.error(erro);
}

console.log(exibirNumero(5));