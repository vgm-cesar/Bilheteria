# Casos de teste · Cancelamento e reembolso

O cancelamento é feito em "Meus pedidos". "Hoje" é 10/12/2026.

### CT-CAN-01 · Cancelar dentro do prazo
- **Passos:** comprar 1 ingresso da Feira de Tecnologia (17/12) e cancelar.
- **Esperado:** "Pedido cancelado. Reembolso de R$ 40,00."; o pedido passa para "Cancelado".
- **Automatizado:**
  - API: "cancela dentro do prazo com reembolso integral"
  - Tela: "cancela um pedido dentro do prazo e mostra o reembolso"

### CT-CAN-02 · Cancelar exatamente 7 dias antes
- **Passos:** cancelar um pedido de R$ 72,00 de um evento daqui a 7 dias.
- **Esperado:** cancelamento aceito, com reembolso integral de R$ 72,00 (o valor pago, já com desconto).
- **Automatizado:** Unidade: "permite cancelar exatamente 7 dias antes, com reembolso integral"

### CT-CAN-03 · Cancelar a menos de 7 dias
- **Passos:** tentar cancelar o pedido #2 (Stand-up: QA de Plantão, 14/12).
- **Esperado:** recusado com "Cancelamento permitido somente até 7 dias antes do evento."; o pedido continua "Pago".
- **Automatizado:**
  - Unidade: "recusa cancelar a menos de 7 dias do evento"
  - API: "recusa cancelar a menos de 7 dias do evento"
  - Tela: "não cancela a menos de 7 dias do evento"

### CT-CAN-04 · Os ingressos voltam ao estoque
- **Passos:** comprar 2 ingressos da Feira de Tecnologia (estoque 98) e cancelar.
- **Esperado:** o estoque volta para 100.
- **Automatizado:** API: "cancelamento devolve os ingressos ao estoque"

### CT-CAN-05 · Pedido já cancelado
- **Passos:** tentar cancelar um pedido que já está cancelado.
- **Esperado:** recusado com "Este pedido já está cancelado."
- **Automatizado:** Unidade: "recusa cancelar um pedido já cancelado"
