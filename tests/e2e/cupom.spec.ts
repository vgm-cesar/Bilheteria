import { expect, test } from '@playwright/test';
import { comprar } from './ajudantes';

test.beforeEach(async ({ request }) => {
  await request.post('/api/reset');
});

test('aplica o desconto do cupom no total do pedido', async ({ page }) => {
  await comprar(page, 'Feira de Tecnologia', 2, 'FREVO10');

  const linha = page.getByRole('row').filter({ hasText: '#4' });
  await expect(linha).toContainText('FREVO10');
  await expect(linha).toContainText('R$ 72,00');
});

test('mostra erro para cupom vencido', async ({ page }) => {
  await comprar(page, 'Feira de Tecnologia', 1, 'QA20');

  await expect(page.getByRole('alert')).toHaveText('Cupom vencido.');
});
