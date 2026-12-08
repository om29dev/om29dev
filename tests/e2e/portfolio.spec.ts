import { expect, test } from '@playwright/test';

test('presents the updated positioning and filters projects by category', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Om Rajendra Bharambe' })).toBeVisible();
  await expect(page.getByText('Aspiring Software Development Engineer')).toBeVisible();
  await page.getByRole('button', { name: /AI & Machine Learning/ }).click();
  await expect(page.getByText('MH-Weed16 - YOLO26 Weed Detection Pipeline')).toBeVisible();
  await expect(page.getByText('NIRIKSHA', { exact: true })).toHaveCount(0);
});

test('respects a previously saved light theme', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio_theme', 'light'));
  await page.goto('/');

  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('shows Telegram as the messaging contact', async ({ page }) => {
  await page.goto('/');

  const telegramLink = page.locator('#contact').getByRole('link', { name: 'Telegram' });
  await expect(telegramLink).toHaveAttribute('href', 'https://t.me/om29dev');
  await expect(page.locator('#contact a[href^="tel:"]')).toHaveCount(0);
  await expect(page.locator('#contact')).not.toContainText(/\+\d{7,}/);
});

test('mobile navigation opens and closes after choosing a section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
  await menuButton.click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('keeps contributions accessible in the floating navbar and shows featured organizations', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('header')).toHaveCSS('position', 'fixed');
  const contributionsLink = page.getByRole('navigation').getByRole('link', { name: 'Contributions' });
  await expect(contributionsLink).toBeVisible();
  await contributionsLink.click();
  await expect(page.locator('#contributions')).toBeInViewport();
  await expect(page.getByRole('button', { name: /open-telemetry/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /OWASP/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /microsoft/ })).toBeVisible();
  await expect(page.locator('#contributions a[href*="/pull/"]').first()).toBeVisible();
  await expect(page.getByText('Merged', { exact: true }).first()).toBeVisible();

  const moreOrganizations = page.locator('#contributions button[aria-expanded]');
  if (await moreOrganizations.isVisible()) {
    await moreOrganizations.click();
    await expect(moreOrganizations).toHaveAttribute('aria-expanded', 'true');
  }

  const openTelemetry = page.getByRole('button', { name: /open-telemetry/ });
  await openTelemetry.click();
  await expect(openTelemetry).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#contributions a[href*="/pull/"]').first()).toBeVisible();
  await openTelemetry.click();
  await expect(openTelemetry).toHaveAttribute('aria-pressed', 'false');
});

test('shows all navigation links in the desktop navbar', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');

  const desktopNavigation = page.locator('header nav').first();
  await expect(desktopNavigation).toBeVisible();
  for (const label of ['Projects', 'Contributions', 'Skills', 'Milestones', 'Certifications', 'Education']) {
    await expect(desktopNavigation.getByRole('link', { name: label })).toBeVisible();
  }
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeHidden();
});
