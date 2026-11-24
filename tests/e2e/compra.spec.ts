import { expect, test } from '@playwright/test';
import { comprar } from './ajudantes';

test.beforeEach(async ({ request }) => {
  await request.post('/api/reset');
});

test('compra ingressos e vê o pedido em Meus pedidos', async ({ page }) => {
  await comprar(page, 'Feira de Tecnologia', 2);

  await expect(page).toHaveURL(/\/pedidos/);
  await expect(page.getByRole('status')).toHaveText('Compra realizada! Pedido #4.');
  const linha = page.getByRole('row').filter({ hasText: '#4' });
  await expect(linha).toContainText('Feira de Tecnologia');
  await expect(linha).toContainText('R$ 80,00');
  await expect(linha).toContainText('Pago');
});

test('mostra erro ao passar do limite de ingressos por pessoa', async ({ page }) => {
  await comprar(page, 'Festival de Frevo', 3);

  await expect(page.getByRole('alert')).toHaveText('Limite de 4 ingressos por pessoa neste evento. Você já tem 2.');
  await expect(page.getByLabel('Quantidade')).toHaveValue('3');
});

test('evento esgotado não oferece compra', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Peça: O Bug do Milênio' }).click();

  await expect(page.getByText('Esgotado')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Comprar' })).toHaveCount(0);
});
