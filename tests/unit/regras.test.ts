import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  MENSAGENS,
  calcularTotal,
  diasEntre,
  formatarReais,
  ingressosDoUsuario,
  normalizarCupom,
  validarCancelamento,
  validarCompra,
  validarCupom,
  vendasAbertas,
} from '../../src/domain/regras';
import type { Cupom, Evento, Pedido } from '../../src/domain/tipos';

const HOJE = '2026-12-10';

const evento = (dados: Partial<Evento> = {}): Evento => ({
  id: 'show',
  nome: 'Show',
  local: 'Recife',
  data: '2026-12-28',
  precoCentavos: 8000,
  disponiveis: 100,
  ...dados,
});

const pedido = (dados: Partial<Pedido> = {}): Pedido => ({
  id: 1,
  usuarioId: 'u1',
  eventoId: 'show',
  quantidade: 1,
  cupom: null,
  totalCentavos: 8000,
  status: 'pago',
  ...dados,
});

const CUPONS: Cupom[] = [
  { codigo: 'FREVO10', descontoPercentual: 10, validoAte: '2026-12-31' },
  { codigo: 'HOJE15', descontoPercentual: 15, validoAte: HOJE },
  { codigo: 'VELHO20', descontoPercentual: 20, validoAte: '2026-12-01' },
];

const comprar = (quantidade: number, opcoes: { evento?: Evento; pedidos?: Pedido[]; cupom?: string | null } = {}) =>
  validarCompra(
    { evento: opcoes.evento ?? evento(), usuarioId: 'u1', quantidade, cupom: opcoes.cupom ?? null },
    opcoes.pedidos ?? [],
    CUPONS,
    HOJE,
  );

describe('datas', () => {
  test('conta os dias entre duas datas', () => {
    assert.equal(diasEntre('2026-12-10', '2026-12-17'), 7);
    assert.equal(diasEntre('2026-12-10', '2026-12-05'), -5);
  });

  test('as vendas fecham no dia do evento', () => {
    assert.equal(vendasAbertas(evento({ data: '2026-12-11' }), HOJE), true);
    assert.equal(vendasAbertas(evento({ data: HOJE }), HOJE), false);
    assert.equal(vendasAbertas(evento({ data: '2026-12-05' }), HOJE), false);
  });
});

describe('compra', () => {
  test('aceita uma compra válida e calcula o total', () => {
    const r = comprar(2);
    assert.deepEqual(r, { ok: true, valor: { quantidade: 2, cupom: null, totalCentavos: 16000 } });
  });

  for (const quantidade of [0, 5, 2.5, Number.NaN]) {
    test(`recusa a quantidade ${quantidade}`, () => {
      assert.deepEqual(comprar(quantidade), { ok: false, erro: MENSAGENS.quantidadeInvalida });
    });
  }

  test('recusa evento com vendas encerradas', () => {
    assert.deepEqual(comprar(1, { evento: evento({ data: HOJE }) }), { ok: false, erro: MENSAGENS.vendasEncerradas });
  });

  test('recusa evento esgotado', () => {
    assert.deepEqual(comprar(1, { evento: evento({ disponiveis: 0 }) }), { ok: false, erro: MENSAGENS.esgotado });
  });

  test('recusa quantidade maior que a disponível', () => {
    assert.deepEqual(comprar(3, { evento: evento({ disponiveis: 2 }) }), { ok: false, erro: 'Ingressos insuficientes. Restam 2.' });
  });

  test('soma os pedidos anteriores no limite por pessoa', () => {
    const r = comprar(3, { pedidos: [pedido({ quantidade: 2 })] });
    assert.deepEqual(r, { ok: false, erro: 'Limite de 4 ingressos por pessoa neste evento. Você já tem 2.' });
  });

  test('permite chegar exatamente ao limite', () => {
    assert.equal(comprar(2, { pedidos: [pedido({ quantidade: 2 })] }).ok, true);
  });

  test('pedidos cancelados não contam no limite', () => {
    const pedidos = [pedido({ quantidade: 2 }), pedido({ id: 2, quantidade: 2, status: 'cancelado' })];
    assert.equal(ingressosDoUsuario(pedidos, 'u1', 'show'), 2);
    assert.equal(comprar(2, { pedidos }).ok, true);
  });

  test('pedidos de outro evento ou de outra pessoa não contam no limite', () => {
    const pedidos = [pedido({ quantidade: 4, eventoId: 'outro' }), pedido({ quantidade: 4, usuarioId: 'u2' })];
    assert.equal(comprar(4, { pedidos }).ok, true);
  });
});

describe('cupom', () => {
  test('ignora maiúsculas, minúsculas e espaços nas pontas', () => {
    assert.equal(normalizarCupom('  frevo10 '), 'FREVO10');
    assert.equal(normalizarCupom('   '), null);
  });

  test('aplica o desconto no total', () => {
    const r = comprar(2, { cupom: 'frevo10' });
    assert.ok(r.ok);
    assert.equal(r.valor.totalCentavos, 14400);
    assert.equal(r.valor.cupom?.codigo, 'FREVO10');
  });

  test('vale até o último dia de validade', () => {
    assert.equal(validarCupom('HOJE15', CUPONS, HOJE).ok, true);
  });

  test('recusa cupom vencido', () => {
    assert.deepEqual(validarCupom('VELHO20', CUPONS, HOJE), { ok: false, erro: MENSAGENS.cupomVencido });
  });

  test('recusa cupom inexistente', () => {
    assert.deepEqual(comprar(1, { cupom: 'NAOEXISTE' }), { ok: false, erro: MENSAGENS.cupomInvalido });
  });

  test('arredonda o desconto para o centavo mais próximo', () => {
    assert.equal(calcularTotal(3333, 1, CUPONS[0]!), 3000);
    assert.equal(calcularTotal(1005, 1, CUPONS[1]!), 854);
  });
});

describe('cancelamento', () => {
  test('permite cancelar exatamente 7 dias antes, com reembolso integral', () => {
    const r = validarCancelamento(pedido({ totalCentavos: 7200 }), evento({ data: '2026-12-17' }), HOJE);
    assert.deepEqual(r, { ok: true, valor: { reembolsoCentavos: 7200 } });
  });

  test('recusa cancelar a menos de 7 dias do evento', () => {
    const r = validarCancelamento(pedido(), evento({ data: '2026-12-16' }), HOJE);
    assert.deepEqual(r, { ok: false, erro: MENSAGENS.prazoCancelamento });
  });

  test('recusa cancelar um pedido já cancelado', () => {
    const r = validarCancelamento(pedido({ status: 'cancelado' }), evento(), HOJE);
    assert.deepEqual(r, { ok: false, erro: MENSAGENS.pedidoJaCancelado });
  });
});

test('formata valores em reais', () => {
  assert.equal(formatarReais(14400), 'R$ 144,00');
  assert.equal(formatarReais(854), 'R$ 8,54');
  assert.equal(formatarReais(123456789), 'R$ 1.234.567,89');
});
