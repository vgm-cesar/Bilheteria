---
name: verificar-entrega
description: Roda a verificação completa antes de entregar uma mudança (tipos, testes de regra, de API e de tela) e resume o resultado numa tabela.
disable-model-invocation: true
---

# Verificar antes de entregar

1. Rode `npm run typecheck`.
2. Rode `npm run test:unit`.
3. Rode `npm run test:api`.
4. Rode `npm run test:e2e`.
5. Não corrija nada. Se uma etapa falhar, anote o erro e siga para a próxima.
6. Termine com uma tabela de três colunas (etapa, resultado, quantidade de testes) e uma última linha: "pronto para entregar" ou "não entregar", com o motivo.
