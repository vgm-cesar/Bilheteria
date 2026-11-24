import { expect, test } from '@playwright/test';
import { comprar } from './ajudantes';

test.beforeEach(async ({ request }) => {
  await request.post('/api/reset');
});

test('cancela um pedido dentro do prazo e mostra o reembolso', async ({ page }) => {
  await comprar(page, 'Feira de Tecnologia', 1);
  await page.getByRole('button', { name: 'Cancelar pedido 4' }).click();

  await expect(page.getByRole('status')).toHaveText('Pedido cancelado. Reembolso de R$ 40,00.');
  await expect(page.getByRole('row').filter({ hasText: '#4' })).toContainText('Cancelado');
});

test('não cancela a menos de 7 dias do evento', async ({ page }) => {
  await page.goto('/pedidos');
  await page.getByRole('button', { name: 'Cancelar pedido 2' }).click();

  await expect(page.getByRole('alert')).toHaveText('Cancelamento permitido somente até 7 dias antes do evento.');
  await expect(page.getByRole('row').filter({ hasText: '#2' })).toContainText('Pago');
});
