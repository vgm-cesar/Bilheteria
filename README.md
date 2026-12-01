# Bilheteria

Aplicação de exemplo do curso de IA para QA: uma bilheteria de eventos pequena, com regras de negócio claras para escrever, automatizar e quebrar testes.

São 3 telas (Eventos, Evento e Meus pedidos), uma API JSON e testes nas três camadas: regras de negócio, API e ponta a ponta.

## Requisitos

- Node.js 20 ou mais novo
- Git

## Instalação

```bash
npm install
npx playwright install chromium
```

## Rodar a aplicação

```bash
npm run dev
```

Abra http://localhost:3000. Os dados ficam em memória: o botão **Resetar dados**, no topo de todas as telas, volta tudo ao estado inicial. Reiniciar o servidor também.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe a aplicação e reinicia quando um arquivo muda |
| `npm start` | Sobe a aplicação sem reiniciar sozinha |
| `npm test` | Roda tudo: verificação de tipos, testes de regras, de API e de ponta a ponta |
| `npm run typecheck` | Verifica os tipos do TypeScript |
| `npm run test:unit` | Testes das regras de negócio |
| `npm run test:api` | Testes da API, com Playwright |
| `npm run test:e2e` | Testes de ponta a ponta no navegador, com Playwright |

Os testes do Playwright sobem a aplicação sozinhos. Depois de uma execução, `npx playwright show-report` abre o relatório.

## Estrutura

```
src/
  domain/        regras de negócio (funções puras) e tipos
  dados.ts       dados de exemplo: eventos, cupons e pedidos
  loja.ts        estado em memória e operações de compra e cancelamento
  server.ts      servidor HTTP: API em /api e as telas
  web/           HTML das telas
public/          CSS
tests/
  unit/          testes das regras (node:test)
  api/           testes da API (Playwright)
  e2e/           testes de ponta a ponta (Playwright)
docs/dominio/    documento de domínio e histórico de mudanças
docs/casos-de-teste/  os testes automatizados escritos como casos de teste
docs/anotacoes/  ticket, ata e conversa do time de cada área
```

## Regras de negócio

As regras estão descritas em [docs/dominio/visao-geral.md](docs/dominio/visao-geral.md).

O que já está testado, escrito como casos de teste (com passos e resultado esperado), está em [docs/casos-de-teste/](docs/casos-de-teste/LEIA-ME.md).

## API

| Método e rota | O que faz | Respostas |
| --- | --- | --- |
| `GET /api/eventos` | Lista os eventos | 200 |
| `GET /api/eventos/:id` | Um evento | 200, 404 |
| `GET /api/pedidos` | Pedidos da cliente | 200 |
| `POST /api/pedidos` | Compra. Corpo: `{ "eventoId", "quantidade", "cupom"? }` | 201, 400, 404, 422 |
| `POST /api/pedidos/:id/cancelar` | Cancela um pedido | 200, 404, 422 |
| `POST /api/reset` | Volta os dados ao estado inicial | 204 |

Erros de regra de negócio respondem 422 com `{ "erro": "mensagem" }`.

## Dados de exemplo

A data de "hoje" é fixa em 10/12/2026, para os testes não dependerem do relógio. Para mudar: `HOJE=2026-12-20 npm run dev` (no Windows PowerShell: `$env:HOJE="2026-12-20"; npm run dev`).

| Evento | Data | Bom para testar |
| --- | --- | --- |
| Festival de Frevo | 28/12 | Limite por pessoa (a cliente já tem 2) |
| Stand-up: QA de Plantão | 14/12 | Cancelamento fora do prazo (pedido #2) |
| Feira de Tecnologia | 17/12 | Cancelamento no limite exato de 7 dias |
| Peça: O Bug do Milênio | 20/12 | Evento esgotado |
| Concerto de Fim de Ano | 31/12 | Poucos ingressos restantes (3) |
| Workshop de Testes Automatizados | 05/12 | Vendas encerradas |

A cliente começa com 3 pedidos: #1 e #2 pagos e #3 cancelado.

## Branches

- `main`: a aplicação com todos os testes passando.
- `lab-1`: usada no Laboratório 1 do curso.
