import { expect, test } from '@playwright/test';

test('leads with the four flagship projects in order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: /Om Rajendra\s*Bharambe/ })).toBeVisible();
  await expect(page.locator('#work .panel h3')).toHaveText(['NIRIKSHA', 'Semantic Intel', 'WeedSight AI', 'Nivora']);
});

test('filters and expands the other projects', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Backend & Full-Stack/ }).click();
  const quiz = page.getByRole('button', { name: /Quiz Portal Server/ });
  await quiz.click();
  await expect(quiz).toHaveAttribute('aria-expanded', 'true');
});

test('mesh packets reroute or stop when nodes go down', async ({ page }) => {
  await page.goto('/');
  for (const n of [1, 2]) await page.getByRole('button', { name: `Sensor node ${n}` }).press('Enter');
  await expect(page.getByText('No route left. Bring a node back.')).toBeVisible();
});

test('command menu opens with the keyboard and jumps to a section', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  await page.getByRole('textbox', { name: 'Search commands' }).fill('awards');
  await page.keyboard.press('Enter');
  await expect(page.locator('#awards h2')).toBeInViewport();
});

test('remembers the chosen theme', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio_theme', 'light'));
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('shows contacts without a phone number and serves the résumé', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('#contact').getByRole('link', { name: 'Telegram' })).toHaveAttribute('href', 'https://t.me/om29dev');
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  expect((await request.get('/Om-Bharambe-Resume.pdf')).headers()['content-type']).toContain('pdf');
});

test('mobile menu works and nothing overflows sideways', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await menu.click();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Skills' }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('serves the page content before any script runs', async ({ request }) => {
  const html = await (await request.get('/')).text();
  expect(html).toContain('NIRIKSHA');
  expect(html).toContain('Certificates and courses');
});

test('lists every certificate and opens one', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await expect(page.locator('.gallery li')).toHaveCount(5);
  await page.getByRole('button', { name: 'Show all 16 certificates' }).click();
  await expect(page.locator('.gallery li')).toHaveCount(16);
  await page.getByRole('button', { name: /Java Masterclass/ }).click();
  await expect(page.getByRole('link', { name: /Verify/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('lists every mobile project under Mobile Development', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Mobile Development/ }).click();
  await expect(page.locator('.index strong')).toHaveCount(5);
  await page.getByRole('button', { name: 'Show all 8 projects' }).click();
  await expect(page.locator('.index strong')).toHaveText(
    ['Nivora', 'GatiGo', 'KrishiMitra', 'Civic Voice', 'Vatsalya', 'FinMate', 'Clubmate', 'TESSIQ']);
});

test('sections move into place as the page scrolls', async ({ page }) => {
  await page.goto('/');
  const row = page.locator('#awards .ledger li').first();
  await expect(row).toHaveCSS('opacity', '0');
  await row.evaluate((e) => window.scrollTo({ top: (e as HTMLElement).offsetTop + e.closest('section')!.offsetTop - 200, behavior: 'instant' }));
  await expect(row).toHaveCSS('opacity', '1');
});

test('the last block is fully shown at the bottom of the page', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(page.locator('#contact > .scroll')).toHaveCSS('opacity', '1');
});

test('reduced motion shows everything without scroll effects', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#awards .ledger li').first()).toHaveCSS('opacity', '1');
  await expect(page.locator('#contact > .scroll')).toHaveCSS('transform', 'none');
});
