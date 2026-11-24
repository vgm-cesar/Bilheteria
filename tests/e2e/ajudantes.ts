import type { Page } from '@playwright/test';

/** Abre um evento a partir da lista e preenche o formulário de compra. */
export async function comprar(page: Page, evento: string, quantidade: number, cupom?: string): Promise<void> {
  await page.goto('/');
  await page.getByRole('link', { name: evento }).click();
  await page.getByLabel('Quantidade').fill(String(quantidade));
  if (cupom) await page.getByLabel('Cupom (opcional)').fill(cupom);
  await page.getByRole('button', { name: 'Comprar' }).click();
}
