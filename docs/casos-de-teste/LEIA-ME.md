# Casos de teste

Os testes automatizados da Bilheteria, escritos como casos de teste, para ler sem abrir o código.

Cada caso diz o que se espera e onde está automatizado:

- **Unidade**: `tests/unit/regras.test.ts` (só a regra, sem tela nem servidor)
- **API**: `tests/api/pedidos.spec.ts`
- **Tela**: `tests/e2e/`

Os dados iniciais são sempre os mesmos ("Resetar dados" volta a eles), e "hoje" é 10/12/2026.

| Arquivo | Área |
| --- | --- |
| [compra.md](compra.md) | Compra de ingressos |
| [cupom.md](cupom.md) | Cupom de desconto |
| [cancelamento.md](cancelamento.md) | Cancelamento e reembolso |
| [geral.md](geral.md) | Eventos, datas e dados |

Um caso escrito aqui e um teste automatizado devem andar juntos: quando um mudar, o outro muda também.
