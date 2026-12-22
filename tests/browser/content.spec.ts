import { expect, test } from '@playwright/test';
import { languageKey, supported } from '../../i18n/config';
import { messages } from '../../i18n/translate';

for (const locale of supported) {
  test(`portfolio content and narrow layouts in ${locale}`, async ({ page, baseURL }) => {
    const copy = messages[locale];

    if (!baseURL) throw new Error('Expected a local portfolio server');
    await page.context().addCookies([{ name: languageKey, value: locale, url: baseURL }]);
    await page.route('**/api/github-activity', (route) =>
      route.fulfill({ json: { unavailable: true } }),
    );
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('#experience')).toContainText(copy.career.localsDescription);
    await expect(page.locator('#milestones')).toContainText(copy.journey.printingCopy);
    await expect(page.locator('#projects')).toContainText(copy.work.taxDescription);

    for (const width of [320, 768, 901, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      const clipped = await page
        .locator('main h2, main h3')
        .evaluateAll((headings) =>
          headings
            .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
            .map((el) => el.textContent),
        );

      expect(clipped, `Headings at ${width}px`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    }

    await page.setViewportSize({ width: 320, height: 800 });
    for (const [path, text] of [
      ['/projects/skattebasserne', copy.work.taxContribution],
      ['/work/sonavra', copy.sonavra.durableCopy],
      ['/work/unified-payments', copy.payments.walletCopy],
      ['/notes', copy.articles.jobsBody],
      ['/credits', copy.credits.rendering],
    ]) {
      await page.goto(path);
      await expect(page.locator('main')).toContainText(text);
      const heading = page.locator('h1');
      await expect(heading).toBeVisible();
      expect(
        await heading.evaluate((el) => el.scrollWidth - el.clientWidth),
        path,
      ).toBeLessThanOrEqual(1);
    }
  });
}
