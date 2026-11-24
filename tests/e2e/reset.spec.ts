import { expect, test } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  await request.post('/api/reset');
});

test('o botão Resetar dados volta tudo ao estado original', async ({ page, request }) => {
  await request.post('/api/pedidos', { data: { eventoId: 'feira-de-tecnologia', quantidade: 2 } });
  await page.goto('/pedidos');
  await expect(page.getByRole('row').filter({ hasText: '#4' })).toBeVisible();

  await page.getByRole('button', { name: 'Resetar dados' }).click();

  await expect(page.getByRole('status')).toHaveText('Dados restaurados ao estado original.');
  await expect(page.getByRole('listitem').filter({ hasText: 'Feira de Tecnologia' })).toContainText('100 disponíveis');

  await page.getByRole('link', { name: 'Meus pedidos' }).click();
  await expect(page.getByRole('row').filter({ hasText: '#4' })).toHaveCount(0);
  await expect(page.getByRole('row').filter({ hasText: '#3' })).toContainText('Cancelado');
});
