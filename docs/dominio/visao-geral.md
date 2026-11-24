# Bilheteria: visão do produto

A Bilheteria vende ingressos para eventos culturais. A pessoa vê a lista de eventos, compra ingressos (com ou sem cupom de desconto) e acompanha os pedidos em "Meus pedidos", de onde também pode cancelar.

Nesta versão não há login: a aplicação usa sempre a mesma cliente, Ana Souza.

## Eventos

Cada evento tem nome, local, data, preço do ingresso e quantidade de ingressos disponíveis. Na lista, cada evento mostra a sua situação: quantos ingressos estão disponíveis, "Esgotado" ou "Vendas encerradas".

As vendas acontecem até a véspera do evento. No dia do evento, as vendas fecham. Quando um evento está esgotado ou com as vendas encerradas, a tela não oferece o formulário de compra.

## Compra

Na tela do evento, a pessoa informa a quantidade de ingressos e, se tiver, um cupom. O botão que conclui a compra se chama "Finalizar compra".

Cada pessoa pode ter no máximo 4 ingressos por evento, somando todos os pedidos que estão valendo. Pedidos cancelados não contam nesse limite. A quantidade de um pedido precisa ser um número inteiro de 1 a 4.

Se a pessoa pedir mais ingressos do que os que restam, a compra é recusada e a mensagem informa quantos restam.

A compra é paga na hora: todo pedido nasce com o status "pago". Depois de uma compra bem-sucedida, a pessoa vai para "Meus pedidos" e vê a confirmação com o número do pedido.

### Mensagens da compra

| Situação | Mensagem |
| --- | --- |
| Compra concluída | Compra realizada! Pedido #N. |
| Quantidade fora de 1 a 4 | Quantidade inválida. |
| Evento no dia ou depois da data | Vendas encerradas para este evento. |
| Nenhum ingresso disponível | Ingressos esgotados. |
| Menos ingressos do que o pedido | Ingressos insuficientes. Restam N. |
| Passaria do limite por pessoa | Limite de 4 ingressos por pessoa neste evento. Você já tem N. |
| Cupom que não existe | Cupom inválido. |
| Cupom fora da validade | Cupom vencido. |

## Cupons

Um cupom dá um desconto em porcentagem sobre o total do pedido e vale até a data de validade, inclusive. O código do cupom não diferencia maiúsculas de minúsculas, e espaços antes ou depois do código são ignorados. Cada pedido aceita um cupom.

O desconto é arredondado para o centavo mais próximo.

| Cupom | Desconto | Válido até |
| --- | --- | --- |
| FREVO10 | 10% | 31/12/2026 |
| NATAL15 | 15% | 10/12/2026 |
| QA20 | 20% | 01/12/2026 |

## Cancelamento e reembolso

Um pedido pago pode ser cancelado até 7 dias antes do evento. O reembolso é integral: devolve o valor pago, já com o desconto do cupom. Os ingressos do pedido cancelado voltam a ficar disponíveis para venda.

Com menos de 7 dias para o evento, o cancelamento não é permitido. Um pedido cancelado não pode ser cancelado de novo.

| Situação | Mensagem |
| --- | --- |
| Cancelamento concluído | Pedido cancelado. Reembolso de R$ X. |
| Menos de 7 dias para o evento | Cancelamento permitido somente até 7 dias antes do evento. |
| Pedido já cancelado | Este pedido já está cancelado. |

## A data de "hoje"

Para que as regras de data não dependam do dia em que a aplicação roda, ela usa uma data fixa como "hoje": 10/12/2026. Essa data pode ser trocada pela variável de ambiente `HOJE` (formato AAAA-MM-DD).

Mudanças de comportamento ao longo do tempo ficam registradas em [historico-de-mudancas.md](historico-de-mudancas.md).
