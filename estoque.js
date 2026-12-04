// function podeAtenderPedido(estoque, pedido) {
//   const estoqueValido = Number.isInteger(estoque) && estoque >= 0;
//   const pedidoValido = Number.isInteger(pedido) && pedido > 0;

//   if (!estoqueValido || !pedidoValido) {
//     return "Quantidade inválida";
//   }

//   return pedido <= estoque;
// }

// function estoqueAposVenda(estoque, pedido) {
//   const estoqueValido = Number.isInteger(estoque) && estoque >= 0;
//   const pedidoValido = Number.isInteger(pedido) && pedido > 0;

//   if (!estoqueValido || !pedidoValido) {
//     return "Quantidade inválida";
//   }

//   if (pedido > estoque) {
//     return "Estoque insuficiente";
//   }

//   return estoque - pedido;
// }

// // Conferência da primeira versão
// console.log(podeAtenderPedido(10, 4)); // true
// console.log(podeAtenderPedido(3, 4));  // false
// console.log(podeAtenderPedido("10", 4)); // "Quantidade inválida"

// console.log(estoqueAposVenda(10, 4)); // 6
// console.log(estoqueAposVenda(3, 4));  // "Estoque insuficiente"
// console.log(estoqueAposVenda(5, 4));  // 1

//REFATORAÇÃO

// function dadosValidos(estoque, pedido) {
//   const estoqueValido = Number.isInteger(estoque) && estoque >= 0;
//   const pedidoValido = Number.isInteger(pedido) && pedido > 0;
//   return estoqueValido && pedidoValido;
// }

// function podeAtenderPedido(estoque, pedido) {
//   if (!dadosValidos(estoque, pedido)) {
//     return "Quantidade inválida";
//   }

//   return pedido <= estoque;
// }

// function estoqueAposVenda(estoque, pedido) {
//   if (!dadosValidos(estoque, pedido)) {
//     return "Quantidade inválida";
//   }

//   if (pedido > estoque) {
//     return "Estoque insuficiente";
//   }

//   return estoque - pedido;
// }

// console.log(podeAtenderPedido(10, 4)); // true
// console.log(podeAtenderPedido(3, 4)); // false
// console.log(podeAtenderPedido("10", 4)); // "Quantidade inválida"

// console.log(estoqueAposVenda(10, 4)); // 6
// console.log(estoqueAposVenda(3, 4)); // "Estoque insuficiente"
// console.log(estoqueAposVenda(5, 4)); // 1

//REGRA NOVA

// function dadosValidos(estoque, pedido) {
//   const estoqueValido = Number.isInteger(estoque) && estoque >= 0;
//   const pedidoValido = Number.isInteger(pedido) && pedido > 0;
//   return estoqueValido && pedidoValido;
// }

// function podeAtenderPedido(estoque, pedido) {
//   if (!dadosValidos(estoque, pedido)) {
//     return "Quantidade inválida";
//   }

//   return pedido <= estoque;
// }

// function estoqueAposVenda(estoque, pedido) {
//   if (!dadosValidos(estoque, pedido)) {
//     return "Quantidade inválida";
//   }

//   if (pedido > estoque) {
//     return "Estoque insuficiente";
//   }

//   const saldo = estoque - pedido;

//   if (saldo < 2) {
//     return "Estoque mínimo atingido";
//   }

//   return saldo;
// }

// // Conferência antes/depois da regra nova
// console.log(estoqueAposVenda(5, 4)); // Antes: 1 | Depois: "Estoque mínimo atingido"
// console.log(estoqueAposVenda(5, 3)); // Antes e depois: 2
// console.log(estoqueAposVenda(3, 4)); // Antes e depois: "Estoque insuficiente"

//ENTREGA

function dadosValidos(estoque, pedido) {
  const estoqueValido = Number.isInteger(estoque) && estoque >= 0;
  const pedidoValido = Number.isInteger(pedido) && pedido > 0;
  return estoqueValido && pedidoValido;
}

function podeAtenderPedido(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }

  return pedido <= estoque;
}

function estoqueAposVenda(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }

  if (pedido > estoque) {
    return "Estoque insuficiente";
  }

  const saldo = estoque - pedido;

  if (saldo < 2) {
    return "Estoque mínimo atingido";
  }

  return saldo;
}

function rodarTeste(nome, entradaTexto, esperado, obtido) {
  console.log("=== " + nome + " ===");
  console.log("Entrada:", entradaTexto);
  console.log("Esperado:", esperado);
  console.log("Obtido:", obtido);
  if (obtido === esperado) {
    console.log("PASSOU");
  } else {
    console.log("FALHOU");
  }
  console.log("");
}

rodarTeste(
  "Teste 1: Entrada inválida em podeAtenderPedido",
  'podeAtenderPedido("10", 4)',
  "Quantidade inválida",
  podeAtenderPedido("10", 4)
);

rodarTeste(
  "Teste 2: Pedido maior que o estoque em podeAtenderPedido",
  "podeAtenderPedido(3, 4)",
  false,
  podeAtenderPedido(3, 4)
);

rodarTeste(
  "Teste 3: Pedido válido em podeAtenderPedido",
  "podeAtenderPedido(10, 4)",
  true,
  podeAtenderPedido(10, 4)
);

rodarTeste(
  "Teste 4: Pedido maior que o estoque em estoqueAposVenda",
  "estoqueAposVenda(3, 4)",
  "Estoque insuficiente",
  estoqueAposVenda(3, 4)
);

rodarTeste(
  "Teste 5: Saldo de 1 unidade vira estoque mínimo",
  "estoqueAposVenda(5, 4)",
  "Estoque mínimo atingido",
  estoqueAposVenda(5, 4)
);

rodarTeste(
  "Teste 6: Saldo de 2 unidades passa no limite mínimo",
  "estoqueAposVenda(5, 3)",
  2,
  estoqueAposVenda(5, 3)
);

rodarTeste(
  "Teste 7 (caso extra da IA): Pedido quebrado com decimal",
  "estoqueAposVenda(8, 2.5)",
  "Quantidade inválida",
  estoqueAposVenda(8, 2.5)
);