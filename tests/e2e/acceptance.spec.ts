import { expect, test } from "@playwright/test";

import { LINKS } from "../../src/constants/links";
import { LOCALE_STORAGE_KEY } from "../../src/constants/locale";
import { SEO_BY_LOCALE, SITE_URL } from "../../src/constants/seo";
import { ELocale } from "../../src/i18n/types";

const EXPECTED_CV_PATH = "/assets/pdf/cv.pdf";

test("canonical external links and CV expose safe link attributes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#about");
  await page.getByRole("button", { name: "Open menu" }).click();

  for (const { href } of LINKS) {
    const link = page.locator(`#mobile-header-menu a[href="${href}"]`);
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noreferrer");
    await expect(link).toHaveAttribute("aria-label", /.+/);
  }

  await page
    .locator("#mobile-header-menu")
    .getByRole("button", { name: "Close menu" })
    .click();
  const cvLink = page.locator(`a[href="${EXPECTED_CV_PATH}"]`);
  await expect(cvLink).toBeVisible();
  await expect(cvLink).toHaveAttribute("target", "_blank");
  await expect(cvLink).toHaveAttribute("rel", "noreferrer");
  await expect(cvLink).toHaveAttribute("tabindex", "0");
});

test("stored locale and explicit locale update metadata without losing hash", async ({
  page,
}) => {
  await page.addInitScript(
    ({ key, value }) => window.localStorage.setItem(key, value),
    { key: LOCALE_STORAGE_KEY, value: ELocale.Ru },
  );
  await page.goto("/#experience");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(page).toHaveTitle(SEO_BY_LOCALE[ELocale.Ru].title);

  await page.goto("/?lang=de#projects");
  const metadata = SEO_BY_LOCALE[ELocale.De];
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page).toHaveTitle(metadata.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    metadata.description,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    metadata.title,
  );
  await expect(
    page.locator('meta[name="twitter:description"]'),
  ).toHaveAttribute("content", metadata.description);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    `${SITE_URL}?lang=${ELocale.De}`,
  );
  await expect(page).toHaveURL(/\?lang=de#projects$/);
  await expect
    .poll(() =>
      page.evaluate((key) => localStorage.getItem(key), LOCALE_STORAGE_KEY),
    )
    .toBe(ELocale.De);
});

test("mobile menu keeps focus inside and restores it on close", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#about");
  const opener = page.getByRole("button", { name: "Open menu" });
  await opener.click();

  const dialog = page.locator("#mobile-header-menu");
  await expect(
    dialog.getByRole("button", { name: "Close menu" }),
  ).toBeFocused();
  for (let index = 0; index < 16; index += 1) await page.keyboard.press("Tab");
  expect(
    await page.evaluate(() =>
      Boolean(document.activeElement?.closest("#mobile-header-menu")),
    ),
  ).toBe(true);

  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

test("screenshot preview wraps, zooms, closes, and restores focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#projects");

  const projectItem = page.locator(
    '[data-timeline-item-id="project-omnora-authoring"]',
  );
  const detailsToggle = projectItem.locator(".timeline-item__toggle");
  await expect(detailsToggle).toBeEnabled({ timeout: 10_000 });
  await detailsToggle.click();
  const opener = page.locator(".project-gallery__preview").first();
  await opener.click();

  const dialog = page.locator(".screenshot-preview");
  const counter = dialog.locator(".screenshot-preview__counter");
  await expect(dialog).toBeVisible();
  await expect(counter).toContainText("01 / 24");

  await dialog.getByRole("button", { name: "Previous screenshot" }).click();
  await expect(counter).toContainText("24 / 24");
  await dialog.getByRole("button", { name: "Next screenshot" }).click();
  await expect(counter).toContainText("01 / 24");
  await page.keyboard.press("ArrowRight");
  await expect(counter).toContainText("02 / 24");

  const zoom = dialog.locator("button[aria-pressed]");
  await expect(zoom).toHaveAccessibleName("View at actual size");
  await zoom.click();
  await expect(zoom).toHaveAttribute("aria-pressed", "true");
  await expect(zoom).toHaveAccessibleName("Fit image to window");
  await expect(dialog.locator(".screenshot-preview__viewport")).toHaveAttribute(
    "data-zoomed",
    "true",
  );
  await dialog.locator(".screenshot-preview__viewport").dblclick();
  await expect(zoom).toHaveAttribute("aria-pressed", "false");
  await expect(zoom).toHaveAccessibleName("View at actual size");

  await dialog.getByRole("button", { name: "Close preview" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});
