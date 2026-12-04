Etapa 1: Diagnóstico (diagnostico.js)

Comecei criando o diagnostico.js exatamente como estava no enunciado, com o bloco catch (erro) vazio. Quando rodei node diagnostico.js no terminal pela primeira vez, não apareceu nada, o programa rodou e terminou em silêncio.

Depois coloquei console.error(erro) dentro do catch e rodei de novo. Aí sim apareceu o erro real e a pilha mostrando onde quebrou: valor.toFixed não é uma função (TypeError).

Para confirmar isso, adicionei console.log(typeof valor) logo antes do return e comparei duas chamadas:   

    Chamando exibirNumero("5"): o typeof valor saiu "string", e na hora de fazer .toFixed(0) estourou o erro
    
    Chamando exibirNumero(5): o typeof valor saiu "number", e o .toFixed(0) funcionou de boa retornando "5" 
    
A conclusão que tirei é que o problema não era a lógica do .toFixed(0) em si, mas receber dado em formato de texto quando o código esperava número, e ter um catch vazio esconde o bug e dificulta muito achar onde o sistema falhou.

Etapa 2: Primeira versão do estoque (`estoque.js`)

Montei a primeira versão das duas funções pedidas para a papelaria, já colocando as regras para barrar valores zoados antes de fazer qualquer conta:
- `estoque` precisa ser número inteiro maior ou igual a `0`
- `pedido` precisa ser número inteiro maior que `0`
- Se vier qualquer coisa fora disso (tipo texto ou decimal), as duas devolvem `"Quantidade inválida"`

Rodei `node estoque.js` com os casos de conferência e anotei o que saiu no terminal:
- `podeAtenderPedido(10, 4)` deu `true`
- `podeAtenderPedido(3, 4)` deu `false`
- `podeAtenderPedido("10", 4)` deu `"Quantidade inválida"`
- `estoqueAposVenda(10, 4)` deu `6`
- `estoqueAposVenda(3, 4)` deu `"Estoque insuficiente"`
- `estoqueAposVenda(5, 4)` deu `1`

Tudo bateu certinho com o que era esperado nessa primeira etapa, mas já deu pra ver que a validação ficou repetida nas duas funções

Etapa 3: Refatoração com dadosValidos (estoque.js)

Reparei que as duas funções estavam repetindo exatamente a mesma checagem de estoque e pedido. 
Para não ficar copiando e colando regra em dois lugares, separei isso na função dadosValidos(estoque, pedido), que devolve true ou false.   

Troquei as checagens antigas por uma chamada para dadosValidos dentro de podeAtenderPedido e estoqueAposVenda, mantendo a mesma mensagem "Quantidade inválida". Rodei os mesmos testes de antes e os resultados bateram igualzinho, mostrando que a refatoração limpou o código sem quebrar o comportamento.   

Etapa 4: Regra do estoque mínimo (estoque.js)

A papelaria pediu para manter pelo menos 2 unidades de segurança depois de fechar uma venda. Antes de mexer no código, rodei os testes de base para ter o comparativo salvo. Depois, atualizei só a estoqueAposVenda para calcular o saldo e barrar quando ele ficar menor que 2, deixando podeAtenderPedido do mesmo jeito que estava.   

Comparando o antes e o depois no terminal:

estoqueAposVenda(5, 4): antes dava 1, depois passou a retornar "Estoque mínimo atingido"

estoqueAposVenda(5, 3): antes e depois continuou dando 2, porque 2 unidades ainda estão dentro do mínimo permitido

estoqueAposVenda(3, 4): antes e depois continuou dando "Estoque insuficiente", já que nem tem produto para atender o pedido

Etapa 5: Testes no terminal e avaliação da sugestão da IA

Montei uma bateria com 7 testes no `estoque.js` usando `if` e `console.log` para exibir a entrada, o valor esperado, o obtido e o status `PASSOU` ou `FALHOU` de cada caso:
- Cobri entrada inválida com texto (`"10"`), pedido maior que o estoque (`3` em estoque e `4` no pedido), caso com saldo `1` (`5` e `4`) e caso com saldo `2` (`5` e `3`), além de casos válidos em `podeAtenderPedido`
- Pedi um caso extra para a IA e ela sugeriu testar `estoqueAposVenda(8, 2.5)`, com um pedido decimal quebrado
- Antes de rodar, calculei que o esperado seria `"Quantidade inválida"`, porque o pedido tem que ser inteiro maior que zero e `2.5` não passa no `Number.isInteger`
- Rodei `node estoque.js` no terminal e a evidência veio no próprio log: entrada `estoqueAposVenda(8, 2.5)`, esperado `"Quantidade inválida"`, obtido `"Quantidade inválida"`, status `PASSOU` 