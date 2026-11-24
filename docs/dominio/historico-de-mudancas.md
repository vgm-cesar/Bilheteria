# Histórico de mudanças

Registro das mudanças de comportamento decididas pelo time de produto, da mais recente para a mais antiga. Quando um teste quebrar por causa de uma mudança de tela ou de regra, confira aqui se a mudança foi intencional antes de mexer no teste.

## 2026-12-08: botão de compra passa a se chamar "Finalizar compra"

O botão que conclui a compra mudou de "Comprar" para "Finalizar compra". Motivo: em testes com usuários, várias pessoas acharam que "Comprar" só colocava os ingressos num carrinho e saíram da página sem concluir. O novo texto deixa claro que a compra é concluída na hora. Mudança intencional.

## 2026-11-25: cupom aceita letras minúsculas

O código do cupom passou a ignorar maiúsculas e minúsculas e os espaços nas pontas. Motivo: várias reclamações de clientes que digitavam "frevo10" e recebiam "Cupom inválido".

## 2026-11-18: pedidos cancelados não contam no limite

O limite de 4 ingressos por pessoa passou a considerar só os pedidos pagos. Antes, quem cancelava um pedido continuava "gastando" o limite e não conseguia comprar de novo.

## 2026-11-04: cancelamento até 7 dias antes do evento

O prazo de cancelamento com reembolso integral passou de 3 para 7 dias antes do evento, para dar tempo de revender os ingressos devolvidos.
