# Casos de teste · Cupom

Cupons: FREVO10 (10%, até 31/12/2026), NATAL15 (15%, até 10/12/2026) e QA20 (20%, até 01/12/2026). "Hoje" é 10/12/2026.

### CT-CUP-01 · Cupom válido dá desconto
- **Passos:** comprar 2 ingressos da Feira de Tecnologia com FREVO10.
- **Esperado:** total de R$ 72,00 (R$ 80,00 − 10%); o pedido mostra FREVO10.
- **Automatizado:**
  - Unidade: "aplica o desconto no total"
  - API: "aplica cupom e recusa cupom vencido"
  - Tela: "aplica o desconto do cupom no total do pedido"

### CT-CUP-02 · Código em minúsculas ou com espaços
- **Passos:** digitar " frevo10 ".
- **Esperado:** vale como FREVO10.
- **Automatizado:**
  - Unidade: "ignora maiúsculas, minúsculas e espaços nas pontas"
  - API: "aplica cupom e recusa cupom vencido" (usa "frevo10")

### CT-CUP-03 · Último dia de validade
- **Passos:** usar um cupom que vence hoje.
- **Esperado:** o cupom ainda vale.
- **Automatizado:** Unidade: "vale até o último dia de validade"

### CT-CUP-04 · Cupom vencido
- **Passos:** comprar 1 ingresso da Feira de Tecnologia com QA20.
- **Esperado:** compra recusada com "Cupom vencido."
- **Automatizado:**
  - Unidade: "recusa cupom vencido"
  - API: "aplica cupom e recusa cupom vencido"
  - Tela: "mostra erro para cupom vencido"

### CT-CUP-05 · Cupom que não existe
- **Passos:** usar um código que não existe.
- **Esperado:** compra recusada com "Cupom inválido."
- **Automatizado:** Unidade: "recusa cupom inexistente"

### CT-CUP-06 · Arredondamento do desconto
- **Passos:** aplicar desconto num valor que não dá centavos exatos.
- **Esperado:** o total é arredondado para o centavo mais próximo (ex.: R$ 10,05 com 15% dá R$ 8,54).
- **Automatizado:** Unidade: "arredonda o desconto para o centavo mais próximo"
