---
name: convencoes-de-teste
description: Convenções de testes automatizados da Bilheteria (onde fica cada tipo de teste, padrão de seletor, ajudantes, nomes e comentários). Use ao criar, revisar ou corrigir qualquer teste do projeto.
---

# Convenções de teste da Bilheteria

- Testes de tela ficam em `tests/e2e/<área>.spec.ts`; de API, em `tests/api`; de regra, em `tests/unit`.
- Seletores sempre por papel ou rótulo (`getByRole`, `getByLabel`). Nunca por CSS, id ou posição.
- Para comprar pela tela, use o ajudante `comprar(page, evento, quantidade, cupom?)` de `tests/e2e/ajudantes.ts`. Não repita os passos da compra dentro do teste.
- Todo arquivo de teste de tela começa com um `beforeEach` que chama `POST /api/reset`.
- Mensagem de sucesso: `getByRole('status')`. Mensagem de erro: `getByRole('alert')`. Compare o texto exato.
- Nome do teste em português, descrevendo o comportamento: "mostra erro para cupom vencido".
- Acima de cada teste novo, um comentário de uma linha com a regra de negócio verificada: `// Regra: <a regra, em uma frase>`.
- Para rodar só um arquivo: `npx playwright test tests/e2e/<arquivo>.spec.ts`.
