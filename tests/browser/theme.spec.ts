import { expect, test } from '@playwright/test';

test.use({ colorScheme: 'dark' });

test.beforeEach(async ({ page }) => {
  await page.route('**/api/github-activity', (route) =>
    route.fulfill({ json: { unavailable: true } }),
  );
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('the wipe starts at the desktop control and the mobile switch', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  for (const mobile of [false, true]) {
    if (mobile) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator('.mobile-menu-trigger').click();
      await page.locator('.drawer-switch').scrollIntoViewIfNeeded();
    }

    const control = page.locator(mobile ? '.drawer-switch' : '.theme-toggle');
    const trigger = page.locator(mobile ? '.drawer-appearance' : '.theme-toggle');
    await expect(trigger).toBeVisible();
    await trigger.focus();
    // Wait for the drawer to slide into place before measuring the switch.
    if (mobile) {
      await page.getByRole('dialog').evaluate(async (dialog) => {
        await Promise.all(dialog.getAnimations().map((animation) => animation.finished));
      });
    }

    const origin = await control.evaluate((el) => {
      const box = el.getBoundingClientRect();
      return [box.left + box.width / 2, box.top + box.height / 2];
    });

    await trigger.press('Enter');
    const firstFrame = await page.waitForFunction(() => {
      const wipe = document.getAnimations().find((animation) => animation.id === 'theme-wipe');
      if (wipe?.effect instanceof KeyframeEffect) return wipe.effect.getKeyframes()[0].clipPath;
    });

    const start = String(await firstFrame.jsonValue()).match(/^polygon\(([\d.]+)px ([\d.]+)px/);
    expect(Number(start?.[1])).toBeCloseTo(origin[0], 0);
    expect(Number(start?.[2])).toBeCloseTo(origin[1], 0);
    await expect(page.locator('html')).not.toHaveAttribute('data-theme-wipe', '');
    await expect(page.locator('html')).toHaveAttribute('data-theme', mobile ? 'dark' : 'light');
  }

  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('switch')).toBeChecked();
});

test('reduced motion and unsupported browsers switch immediately', async ({ page }) => {
  const root = page.locator('html');
  await page.locator('.theme-toggle').click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(root).not.toHaveAttribute('data-theme-wipe', '');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() =>
    Object.defineProperty(document, 'startViewTransition', { value: undefined }),
  );
  await page.locator('.theme-toggle').click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
});
