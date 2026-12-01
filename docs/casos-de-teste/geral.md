# Casos de teste · Eventos, datas e dados

### CT-GER-01 · Lista de eventos
- **Passos:** listar os eventos.
- **Esperado:** 6 eventos; o Workshop de Testes Automatizados aparece com as vendas fechadas.
- **Automatizado:** API: "lista os eventos com a situação de venda"

### CT-GER-02 · Vendas fecham no dia do evento
- **Passos:** conferir se as vendas estão abertas na véspera, no dia e depois do evento.
- **Esperado:** abertas só até a véspera.
- **Automatizado:** Unidade: "as vendas fecham no dia do evento"

### CT-GER-03 · Contagem de dias
- **Passos:** contar os dias entre duas datas, para frente e para trás.
- **Esperado:** de 10/12 a 17/12 são 7 dias; de 10/12 a 05/12, −5.
- **Automatizado:** Unidade: "conta os dias entre duas datas"

### CT-GER-04 · Valores em reais
- **Passos:** formatar valores.
- **Esperado:** R$ 144,00 · R$ 8,54 · R$ 1.234.567,89.
- **Automatizado:** Unidade: "formata valores em reais"

### CT-GER-05 · Resetar dados
- **Passos:** fazer uma compra e clicar em "Resetar dados".
- **Esperado:** "Dados restaurados ao estado original."; o estoque volta (Feira com 100 disponíveis) e a compra some de "Meus pedidos".
- **Automatizado:** Tela: "o botão Resetar dados volta tudo ao estado original"
