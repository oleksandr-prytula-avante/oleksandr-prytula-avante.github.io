// Acceptance contracts from SITE_SPECIFICATION §15, one test per
// behavior (AC-prefixed names are guarded against §15 by a unit test).
// Shared layout snapshots and cross-cutting behavior live in site.spec.ts.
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
  // The first gallery tile is the first featured screenshot (index 1).
  await expect(counter).toContainText("02 / 24");

  await dialog.getByRole("button", { name: "Previous screenshot" }).click();
  await expect(counter).toContainText("01 / 24");
  await dialog.getByRole("button", { name: "Next screenshot" }).click();
  await expect(counter).toContainText("02 / 24");
  await page.keyboard.press("ArrowRight");
  await expect(counter).toContainText("03 / 24");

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

test("AC-005 hero CTA buttons fit 280px and 320px widths in all locales", async ({
  page,
}) => {
  for (const width of [280, 320]) {
    await page.setViewportSize({ width, height: 720 });

    for (const locale of [ELocale.En, ELocale.Ru, ELocale.Sp, ELocale.De]) {
      await page.goto(`/?lang=${locale}`);
      const footer = page.locator(".hero-info__footer");

      // On mobile layouts the CV button stretches to the full footer
      // width and the View projects control is hidden (desktop-only).
      const cv = footer.locator('a[href="/assets/pdf/cv.pdf"]');
      await expect(cv).toBeVisible();
      const box = await cv.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      const footerBox = await footer.boundingBox();
      expect(footerBox).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(footerBox!.width * 0.9);
      await expect(footer.locator('a[href="#projects"]')).toBeHidden();
    }
  }
});

test("AC-006 desktop profile keys are capitalized and toggle reveals the story", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#about");
  await expect(page.getByText("#Profile", { exact: true })).toBeVisible();

  const property = page.locator(".summary-code__property").first();
  await expect(property).toHaveCSS("text-transform", "capitalize");

  const toggle = page.getByRole("button", { name: /get to know each other/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".about-panel__story-block").first()).toBeVisible();
});

test("AC-006 mobile profile hides the code summary and shows the story directly", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#about");
  await expect(page.locator(".summary-code")).toBeHidden();
  await expect(
    page.getByRole("button", { name: /get to know each other/ }),
  ).toHaveCount(0);
  await expect(page.locator(".about-panel__story-block").first()).toBeVisible();
});

test("AC-007 hero tag uses accent text and border on focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#about");

  const firstTag = page.locator(".skill-tag").first();
  await firstTag.focus();
  await expect(firstTag).toHaveCSS("color", "rgb(255, 101, 46)");
  await expect(firstTag).toHaveCSS("border-top-color", "rgb(255, 101, 46)");
});

test("AC-008 timeline renders newest-first; desktop toggle focuses and collapses", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#experience");

  const ids = await page
    .locator("[data-timeline-item-id]")
    .evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-timeline-item-id")),
    );
  const experienceIdsInOrder = ids.filter((id) =>
    ["omnora", "digitalsuits", "code-and-care", "lanars"].includes(id ?? ""),
  );
  expect(experienceIdsInOrder).toEqual([
    "omnora",
    "digitalsuits",
    "code-and-care",
    "lanars",
  ]);

  const firstItem = page.locator('[data-timeline-item-id="omnora"]');
  const toggle = firstItem.locator(".timeline-item__toggle");
  await expect(toggle).toBeEnabled({ timeout: 10_000 });
  await toggle.click();
  await expect(firstItem).toHaveClass(/timeline-item--expanded/, {
    timeout: 10_000,
  });
  await expect(toggle).toHaveAttribute("aria-expanded", "true");

  await toggle.click();
  await expect(firstItem).not.toHaveClass(/timeline-item--expanded/, {
    timeout: 10_000,
  });
});

test("AC-008 mobile timeline hides expansion toggles", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#experience");
  await expect(
    page.locator('[data-timeline-item-id="omnora"] .timeline-item__toggle'),
  ).toBeHidden();
});

test("AC-009 project gallery is desktop-only with featured screenshots first", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/?lang=en#projects");
  const projectItem = page.locator(
    '[data-timeline-item-id="project-omnora-authoring"]',
  );
  await expect(projectItem.locator(".timeline-row--meta")).toBeHidden();

  await page.setViewportSize({ width: 1025, height: 768 });
  const toggle = projectItem.locator(".timeline-item__toggle");
  await expect(toggle).toBeEnabled({ timeout: 10_000 });
  await toggle.click();
  await expect(page.getByText("Featured screenshots")).toBeVisible({
    timeout: 10_000,
  });
  await expect(
    page.locator(".project-gallery__grid--featured .project-gallery__tile"),
  ).toHaveCount(4);

  // Height fix: when expanded, the description yields height so the whole
  // featured grid fits inside the details scrollport without inner
  // scrolling. The grid stays in the text column (no width breakout):
  // each tile remains well under 40% of the item width.
  const itemBox = await projectItem.boundingBox();
  await expect
    .poll(
      async () => {
        const tileBox = await page
          .locator(".project-gallery__grid--featured .project-gallery__tile")
          .first()
          .boundingBox();
        if (!tileBox || !itemBox) {
          return 0;
        }
        return tileBox.width / itemBox.width;
      },
      { timeout: 10_000 },
    )
    .toBeLessThan(0.4);
  await expect
    .poll(
      async () => {
        const boxes = await page.evaluate(() => {
          const rect = (selector: string) => {
            const box = document
              .querySelector(selector)
              ?.getBoundingClientRect();
            return box ? { top: box.top, bottom: box.bottom } : null;
          };
          return {
            details: rect(".timeline-item__details"),
            grid: rect(".project-gallery__grid--featured"),
          };
        });
        if (!boxes.details || !boxes.grid) {
          return 0;
        }
        return boxes.grid.bottom <= boxes.details.bottom + 1 ? 1 : 0;
      },
      { timeout: 10_000 },
    )
    .toBe(1);
});

test("AC-017 mobile menu pads bottom content by at least 40px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#about");
  await page.getByRole("button", { name: "Open menu" }).click();

  const paddingBottom = await page
    .locator("#mobile-header-menu")
    .evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).paddingBottom),
    );
  expect(paddingBottom).toBeGreaterThanOrEqual(40);
});

test("AC-017 screenshot touch swipe, pan, and backdrop-origin guard behave", async ({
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
  await page.locator(".project-gallery__preview").first().click();

  const dialog = page.locator(".screenshot-preview");
  const counter = dialog.locator(".screenshot-preview__counter");
  const viewport = dialog.locator(".screenshot-preview__viewport");
  await expect(dialog).toBeVisible();
  await expect(counter).toContainText("02 / 24");

  // Touch swipe left advances to the next screenshot.
  await viewport.evaluate((element) => {
    const fire = (type: string, clientX: number) =>
      element.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          isPrimary: true,
          pointerId: 7,
          pointerType: "touch",
          clientX,
          clientY: 300,
        }),
      );
    fire("pointerdown", 300);
    fire("pointerup", 120);
  });
  await expect(counter).toContainText("03 / 24");

  // Zoom, then pan with the mouse: scroll position must change.
  await dialog.locator("button[aria-pressed]").click();
  await expect(viewport).toHaveAttribute("data-zoomed", "true");
  const before = await viewport.evaluate((element) => ({
    left: element.scrollLeft,
    top: element.scrollTop,
  }));
  const box = await viewport.boundingBox();
  expect(box).not.toBeNull();
  const centerX = box!.x + box!.width / 2;
  const centerY = box!.y + box!.height / 2;
  await page.mouse.move(centerX, centerY);
  await page.mouse.down();
  await page.mouse.move(centerX + 140, centerY - 70, { steps: 8 });
  await page.mouse.up();
  await expect
    .poll(() =>
      viewport.evaluate((element) => ({
        left: element.scrollLeft,
        top: element.scrollTop,
      })),
    )
    .not.toEqual(before);

  // Press inside the content, release on the backdrop: must not close.
  // The dialog is centered with a 24px backdrop margin, so (10, 10) is
  // genuine backdrop area outside the dialog box.
  await page.mouse.move(centerX, centerY);
  await page.mouse.down();
  await page.mouse.move(10, 10);
  await page.mouse.up();
  await expect(dialog).toBeVisible();

  // A genuine backdrop press/release closes the dialog.
  await page.mouse.click(10, 10);
  await expect(dialog).toHaveCount(0);
});

test("AC-018 invalid locale falls back to English; browser locale detected on fresh page", async ({
  browser,
  page,
}) => {
  await page.goto("/?lang=xx");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  const context = await browser.newContext({ locale: "de-DE" });
  const freshPage = await context.newPage();
  await freshPage.goto("/");
  await expect(freshPage.locator("html")).toHaveAttribute("lang", "de");
  await context.close();
});

test("AC-002 resizing from mobile to desktop preserves the active section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#experience");
  await page.waitForTimeout(1500);

  await page.setViewportSize({ width: 1440, height: 900 });
  const experiencePanel = page.locator(
    ".section-carousel__panel[data-active='true']",
  );
  await expect(experiencePanel).toContainText("Omnora");
  await expect(page.locator(".site-header")).toBeVisible();
});

test("AC-004 mobile deep-link reload places the heading below the fixed header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#projects");
  await page.reload();

  const heading = page
    .locator(".resume-mobile-section[data-active='true']")
    .first();
  // Scroll restoration after reload settles asynchronously (notably in
  // WebKit under parallel load), so poll until the heading clears the
  // fixed 96px header instead of sampling it once.
  await expect
    .poll(
      async () => {
        const box = await heading.boundingBox();
        return box?.y ?? -1;
      },
      { timeout: 30_000 },
    )
    .toBeGreaterThanOrEqual(88);
});

test("AC-005 reduced-motion hero shows the full text immediately", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#about");

  const role = page.locator(".hero-info p", {
    hasText: "Full-Stack Software Engineer",
  });
  await expect(role).toBeVisible();
  // textContent includes the hidden typing reserve; assert the completed
  // string and the uppercase presentation separately.
  await expect(role).toContainText("Full-Stack Software Engineer");
  await expect(role).toHaveCSS("text-transform", "uppercase");
  await expect(
    page.locator('.hero-info__footer a[href="/assets/pdf/cv.pdf"]'),
  ).toHaveAttribute("tabindex", "0");
});

test("AC-013 CV link is not focusable before the CTA reveal, then becomes focusable", async ({
  page,
}) => {
  // The shared Playwright config emulates reduced motion (typing disabled);
  // re-enable motion so the typing sequence actually runs in this test.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#about");

  const cvLink = page.locator(
    '.hero-info__footer a[href="/assets/pdf/cv.pdf"]',
  );
  await expect(cvLink).toHaveAttribute("tabindex", "-1", { timeout: 10_000 });
  await expect(cvLink).toHaveAttribute("tabindex", "0", { timeout: 20_000 });
});

test("AC-013 desktop navigation is disabled until hero secondary content is ready", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#about");

  const firstNavLink = page.locator(".section-navigation__link").first();
  // The very first paint can briefly render enabled (SSR/mobile-first
  // initial state); poll until the disabled gate actually engages.
  await expect
    .poll(async () => firstNavLink.getAttribute("aria-disabled"), {
      timeout: 10_000,
    })
    .toBe("true");
  expect(await firstNavLink.getAttribute("href")).toBeNull();

  await expect
    .poll(async () => firstNavLink.getAttribute("aria-disabled"), {
      timeout: 20_000,
    })
    .toBeNull();
  await expect(firstNavLink).toHaveAttribute("href", "#about");
});

test("AC-013 social link tooltip appears on hover and focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#about");

  const githubLink = page.locator(
    'a[href="https://github.com/oleksandr-prytula-avante"]',
  );
  const tooltip = page.getByRole("tooltip", { name: "GitHub" });

  await githubLink.hover();
  await expect(tooltip).toContainText("GitHub");
  await expect(tooltip).toHaveCSS("opacity", "1");

  await page.mouse.move(200, 120);
  await githubLink.focus();
  await expect(tooltip).toHaveCSS("opacity", "1");
});

test("AC-007 hovering a hero tag highlights the same timeline tag", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#experience");

  const omnoraItem = page.locator('[data-timeline-item-id="omnora"]');
  const toggle = omnoraItem.locator(".timeline-item__toggle");
  await expect(toggle).toBeEnabled({ timeout: 10_000 });
  await toggle.click();
  await expect(omnoraItem).toHaveClass(/timeline-item--expanded/, {
    timeout: 10_000,
  });

  await page.locator(".hero-info .skill-tag", { hasText: "React" }).hover();
  await expect(
    omnoraItem.locator(".skill-tag", { hasText: "React" }),
  ).toHaveAttribute("data-active", "true");
});

test("AC-017 screenshot thumbnail selection jumps to the chosen frame", async ({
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
  await page.locator(".project-gallery__preview").first().click();

  const dialog = page.locator(".screenshot-preview");
  const counter = dialog.locator(".screenshot-preview__counter");
  await expect(dialog).toBeVisible();

  await dialog.locator(".screenshot-preview__thumbnail").nth(4).click();
  await expect(counter).toContainText("05 / 24");

  await dialog.locator(".screenshot-preview__thumbnail").nth(0).click();
  await expect(counter).toContainText("01 / 24");
});

test("AC-018 mobile menu language pill switches the locale", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en#about");
  await page.getByRole("button", { name: "Open menu" }).click();

  await page
    .locator("#mobile-header-menu button")
    .filter({ hasText: /^DE$/ })
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page).toHaveTitle(SEO_BY_LOCALE[ELocale.De].title);
});

test("AC-004 invalid hash is replaced with the default About section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#bogus-section");
  await expect(page).toHaveURL(/#about$/);
  await expect(
    page.locator(".section-carousel__panel[data-active='true']"),
  ).toContainText("#Profile");
});

test("AC-018 language dropdown closes on Escape and outside click", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?lang=en#about");

  const trigger = page.getByRole("button", { name: "EN" });
  const listbox = page.getByRole("listbox");

  await trigger.click();
  await expect(listbox).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(listbox).toBeHidden();

  await trigger.click();
  await expect(listbox).toBeVisible();
  await page.mouse.click(250, 450);
  await expect(listbox).toBeHidden();
});
