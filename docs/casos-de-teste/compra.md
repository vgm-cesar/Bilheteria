# Casos de teste · Compra

Dados iniciais: a Ana já tem 2 ingressos pagos do Festival de Frevo (pedido #1) e 1 cancelado (pedido #3).

### CT-COMP-01 · Compra válida
- **Passos:** comprar 2 ingressos da Feira de Tecnologia (R$ 40,00 cada).
- **Esperado:** pedido pago de R$ 80,00; a pessoa vai para "Meus pedidos" e vê "Compra realizada! Pedido #4."; o estoque da Feira cai de 100 para 98.
- **Automatizado:**
  - Unidade: "aceita uma compra válida e calcula o total"
  - API: "cria um pedido e reduz os ingressos disponíveis" (3 ingressos: R$ 120,00, estoque 97)
  - Tela: "compra ingressos e vê o pedido em Meus pedidos"

### CT-COMP-02 · Quantidade inválida
- **Passos:** tentar comprar 0, 5, 2,5 ou um valor que não é número.
- **Esperado:** compra recusada com "Quantidade inválida."
- **Automatizado:** Unidade: "recusa a quantidade 0", "5", "2.5" e "NaN"

### CT-COMP-03 · Limite de 4 por pessoa
- **Passos:** a Ana, que já tem 2 do Festival de Frevo, tenta comprar mais 3.
- **Esperado:** compra recusada com "Limite de 4 ingressos por pessoa neste evento. Você já tem 2."; na tela, a quantidade digitada continua no campo.
- **Automatizado:**
  - Unidade: "soma os pedidos anteriores no limite por pessoa"
  - API: "recusa passar do limite de 4 ingressos por pessoa"
  - Tela: "mostra erro ao passar do limite de ingressos por pessoa"

### CT-COMP-04 · Chegar exatamente ao limite
- **Passos:** com 2 ingressos no evento, comprar mais 2.
- **Esperado:** compra aceita (4 é o limite, não passa dele).
- **Automatizado:** Unidade: "permite chegar exatamente ao limite"

### CT-COMP-05 · Pedido cancelado não conta no limite
- **Passos:** com 2 pagos e 2 cancelados no evento, comprar mais 2.
- **Esperado:** compra aceita; só os pagos contam.
- **Automatizado:** Unidade: "pedidos cancelados não contam no limite"

### CT-COMP-06 · Outro evento ou outra pessoa não contam no limite
- **Passos:** com 4 ingressos em outro evento e outra pessoa com 4 neste, comprar 4.
- **Esperado:** compra aceita.
- **Automatizado:** Unidade: "pedidos de outro evento ou de outra pessoa não contam no limite"

### CT-COMP-07 · Vendas encerradas
- **Passos:** tentar comprar do Workshop de Testes Automatizados (05/12, já passou).
- **Esperado:** compra recusada com "Vendas encerradas para este evento."
- **Automatizado:**
  - Unidade: "recusa evento com vendas encerradas"
  - API: "recusa compra de evento com vendas encerradas"

### CT-COMP-08 · Evento esgotado
- **Passos:** abrir a Peça: O Bug do Milênio (0 ingressos).
- **Esperado:** a tela mostra "Esgotado" e não oferece o botão "Comprar"; pela regra, a compra é recusada com "Ingressos esgotados."
- **Automatizado:**
  - Unidade: "recusa evento esgotado"
  - Tela: "evento esgotado não oferece compra"

### CT-COMP-09 · Pedido maior do que o estoque
- **Passos:** com 2 ingressos restando, tentar comprar 3.
- **Esperado:** compra recusada com "Ingressos insuficientes. Restam 2."
- **Automatizado:** Unidade: "recusa quantidade maior que a disponível"

### CT-COMP-10 · Evento que não existe
- **Passos:** pedir ingressos de um evento inexistente pela API.
- **Esperado:** resposta 404.
- **Automatizado:** API: "responde 404 para evento inexistente"
