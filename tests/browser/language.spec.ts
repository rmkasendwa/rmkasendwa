import { expect, test, type Page } from '@playwright/test';
import { languageKey, type Locale } from '../../i18n/config';
import { messages } from '../../i18n/translate';

async function expectLanguage(page: Page, locale: Locale) {
  const role = messages[locale].hero.role;
  await expect(page.locator('html')).toHaveAttribute('lang', locale);
  await expect(page.locator('.hero-title')).toHaveText(role);
  await expect(page).toHaveTitle('Ronald M. Kasendwa | ' + role);
}

async function deviceLanguage(page: Page, language: string) {
  await page.evaluate((value) => {
    Object.defineProperty(navigator, 'languages', { configurable: true, value: [value] });
    window.dispatchEvent(new Event('languagechange'));
  }, language);
}

test.beforeEach(async ({ page }) => {
  // Activity is optional and requires a token in production.
  await page.route('**/api/github-activity', (route) =>
    route.fulfill({ json: { unavailable: true } }),
  );
});

test('legacy storage takes precedence over a different server language', async ({ page }) => {
  await page.addInitScript((key) => localStorage.setItem(key, 'sv'), languageKey);
  const response = await page.goto('/');
  expect(await response?.text()).toContain('<html lang="fr"');
  await expect
    .poll(async () => (await page.context().cookies()).find((c) => c.name === languageKey)?.value)
    .toBe('sv');
  // Check after the streamed server metadata has been processed.
  await page.waitForLoadState('networkidle');
  await expectLanguage(page, 'sv');
});

test('explicit English survives reload and automatic mode follows device changes', async ({
  page,
}) => {
  await page.goto('/');
  await expectLanguage(page, 'fr');
  await page.locator('.language-trigger').click();
  await page.getByRole('button', { name: 'English' }).click();
  await expectLanguage(page, 'en');
  await page.evaluate((key) => localStorage.removeItem(key), languageKey);
  const response = await page.reload();
  expect(await response?.text()).toContain('<html lang="en"');
  await expect
    .poll(() => page.evaluate((key) => localStorage.getItem(key), languageKey))
    .toBe('en');
  await deviceLanguage(page, 'es-MX');
  await expectLanguage(page, 'en');
  await page.locator('.language-trigger').click();
  await page.getByRole('button', { name: messages.en.navigation.automatic }).click();
  await expectLanguage(page, 'es');
  expect(await page.evaluate((key) => localStorage.getItem(key), languageKey)).toBeNull();
  expect((await page.context().cookies()).some((c) => c.name === languageKey)).toBe(false);
  await deviceLanguage(page, 'da-DK');
  await expectLanguage(page, 'da');
});

test('mobile selection updates the open drawer and persists after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.mobile-menu-trigger').click();
  const drawer = page.getByRole('dialog');
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await drawer.locator('summary').click();
  await drawer.getByRole('button', { name: 'Deutsch' }).click();
  await expectLanguage(page, 'de');
  await drawer.getByRole('link', { name: messages.de.navigation.projects }).click();
  await expect(drawer).toBeHidden();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await expect(page).toHaveURL(/#projects$/);
  await page.reload();
  await expectLanguage(page, 'de');
});
