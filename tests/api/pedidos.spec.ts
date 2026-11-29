import { expect, test } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  await request.post('/api/reset');
});

test('lista os eventos com a situação de venda', async ({ request }) => {
  const resposta = await request.get('/api/eventos');
  expect(resposta.status()).toBe(200);
  const eventos = await resposta.json();
  expect(eventos).toHaveLength(6);
  expect(eventos.find((e: { id: string }) => e.id === 'workshop-de-testes')).toMatchObject({ vendasAbertas: false });
});

test('cria um pedido e reduz os ingressos disponíveis', async ({ request }) => {
  const resposta = await request.post('/api/pedidos', { data: { eventoId: 'feira-de-tecnologia', quantidade: 3 } });
  expect(resposta.status()).toBe(201);
  expect(await resposta.json()).toMatchObject({ eventoId: 'feira-de-tecnologia', quantidade: 3, totalCentavos: 12000, status: 'pago' });

  const evento = await (await request.get('/api/eventos/feira-de-tecnologia')).json();
  expect(evento.disponiveis).toBe(97);
});

test('recusa passar do limite de 4 ingressos por pessoa', async ({ request }) => {
  const resposta = await request.post('/api/pedidos', { data: { eventoId: 'festival-de-frevo', quantidade: 3 } });
  expect(resposta.status()).toBe(422);
  expect(await resposta.json()).toEqual({ erro: 'Limite de 4 ingressos por pessoa neste evento. Você já tem 2.' });
});

test('recusa compra de evento com vendas encerradas', async ({ request }) => {
  const resposta = await request.post('/api/pedidos', { data: { eventoId: 'workshop-de-testes', quantidade: 1 } });
  expect(resposta.status()).toBe(422);
  expect(await resposta.json()).toEqual({ erro: 'Vendas encerradas para este evento.' });
});

test('aplica cupom e recusa cupom vencido', async ({ request }) => {
  const valido = await request.post('/api/pedidos', { data: { eventoId: 'feira-de-tecnologia', quantidade: 2, cupom: 'frevo10' } });
  expect(await valido.json()).toMatchObject({ cupom: 'FREVO10', totalCentavos: 7200 });

  const vencido = await request.post('/api/pedidos', { data: { eventoId: 'feira-de-tecnologia', quantidade: 1, cupom: 'QA20' } });
  expect(vencido.status()).toBe(422);
  expect(await vencido.json()).toEqual({ erro: 'Cupom vencido.' });
});

test('responde 404 para evento inexistente', async ({ request }) => {
  const resposta = await request.post('/api/pedidos', { data: { eventoId: 'nao-existe', quantidade: 1 } });
  expect(resposta.status()).toBe(404);
});

test('cancela dentro do prazo com reembolso integral', async ({ request }) => {
  const pedido = await (await request.post('/api/pedidos', { data: { eventoId: 'feira-de-tecnologia', quantidade: 1 } })).json();
  const resposta = await request.post(`/api/pedidos/${pedido.id}/cancelar`);
  expect(resposta.status()).toBe(200);
  expect(await resposta.json()).toMatchObject({ reembolsoCentavos: 4000, pedido: { status: 'cancelado' } });
});

test('cancelamento devolve os ingressos ao estoque', async ({ request }) => {
  const pedido = await (await request.post('/api/pedidos', { data: { eventoId: 'feira-de-tecnologia', quantidade: 2 } })).json();
  expect((await (await request.get('/api/eventos/feira-de-tecnologia')).json()).disponiveis).toBe(98);

  await request.post(`/api/pedidos/${pedido.id}/cancelar`);
  const evento = await (await request.get('/api/eventos/feira-de-tecnologia')).json();
  expect(evento.disponiveis).toBe(100);
});

test('recusa cancelar a menos de 7 dias do evento', async ({ request }) => {
  const resposta = await request.post('/api/pedidos/2/cancelar');
  expect(resposta.status()).toBe(422);
  expect(await resposta.json()).toEqual({ erro: 'Cancelamento permitido somente até 7 dias antes do evento.' });
});
