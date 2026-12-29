import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { projects } from "../src/data/projects";
import { archive } from "../src/data/archive";
import { messages } from "../src/i18n/messages";
import { languages, pages, pathFor, type Locale } from "../src/i18n/site";

const routes = [
  ...pages.map((page) => (lang: Locale) => pathFor(lang, page)),
  ...projects.map(
    (p) => (lang: Locale) => pathFor(lang, "projects", p[lang].slug),
  ),
];
const paths = new Set(
  languages.flatMap((l) => routes.map((route) => route(l))),
);

test("Traducciones completas y rutas únicas", () => {
  expect(paths.size).toBe(languages.length * routes.length);
  for (const dictionary of [messages, archive, ...projects]) {
    for (const lang of languages) {
      expect(Object.keys(dictionary[lang]).sort()).toEqual(
        Object.keys(dictionary.es).sort(),
      );
      for (const value of Object.values(dictionary[lang])) {
        if (typeof value === "string") expect(value.trim()).toBeTruthy();
        else {
          expect(Object.keys(value).sort()).toEqual(
            Object.keys(messages.es.form).sort(),
          );
          for (const text of Object.values(value))
            expect(text.trim()).toBeTruthy();
        }
      }
    }
  }
});

test("La raíz lleva a la portada en español", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/es\/$/);
});

test("Robots y sitemap de páginas públicas", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const site = process.env.SITE_URL;
  if (!site) {
    expect(await robots.text()).not.toContain("Sitemap:");
    return;
  }
  expect(await robots.text()).toContain(
    "Sitemap: " + new URL("/sitemap-index.xml", site),
  );
  const index = await request.get("/sitemap-index.xml");
  expect(await index.text()).toContain(new URL("/sitemap-0.xml", site).href);
  const xml = await (await request.get("/sitemap-0.xml")).text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
  expect(urls.sort()).toEqual(
    languages
      .flatMap((l) => pages.map((p) => new URL(pathFor(l, p), site).href))
      .sort(),
  );
});

for (const lang of languages) {
  test("Revisión local de consulta · " + lang, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 780 });
    await page.goto(pathFor(lang, "contact") + "?material=negro-marquina");
    const form = page.locator("#enquiry");
    await expect(form.locator("select")).toHaveValue("negro-marquina");
    await form.locator("button").click();
    await expect(page.locator("#review")).toBeHidden();
    await form.locator('[name="name"]').fill("Ana López");
    await form.locator('[name="email"]').fill("ana@example.org");
    await form.locator("textarea").fill("Una mesa de 2 m");
    await form.locator("button").click();
    await expect(page.locator("#review")).toContainText("Negro Marquina");
    await expect(page.locator("#review")).toContainText("Ana López");
    await page.keyboard.press("Escape");
    await expect(form.locator("textarea")).toHaveValue("Una mesa de 2 m");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  });
  test("Enlaces y versiones de idioma · " + lang, async ({ page }) => {
    const assets = new Set<string>();
    for (const route of routes) {
      const path = route(lang);
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toHaveCount(1);
      const site = process.env.SITE_URL;
      const isPublic = pages.some((p) => pathFor(lang, p) === path);
      await expect(
        page.locator('meta[name="robots"][content="noindex"]'),
      ).toHaveCount(site && isPublic ? 0 : 1);
      if (site) {
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          "href",
          new URL(path, site).href,
        );
      }
      for (const target of languages) {
        await expect(
          page.locator('.language a[lang="' + target + '"]'),
        ).toHaveAttribute("href", route(target));
        if (process.env.SITE_URL) {
          await expect(
            page.locator('link[hreflang="' + target + '"]'),
          ).toHaveAttribute(
            "href",
            new URL(route(target), process.env.SITE_URL).href,
          );
        }
      }
      const urls = await page.evaluate(() => ({
        links: Array.from(document.links, (a) => a.href),
        assets: Array.from(
          document.querySelectorAll(
            "img[src], script[src], link[rel~=icon], link[rel=stylesheet]",
          ),
          (e) => e.getAttribute("src") || e.getAttribute("href")!,
        ),
        ids: Array.from(document.querySelectorAll("[id]"), (e) => e.id),
      }));
      for (const href of urls.links) {
        const url = new URL(href);
        if (url.origin !== new URL(page.url()).origin) continue;
        expect(paths.has(url.pathname), path + " → " + href).toBeTruthy();
        if (url.hash && url.pathname === path)
          expect(urls.ids).toContain(decodeURIComponent(url.hash.slice(1)));
      }
      for (const src of urls.assets) {
        const url = new URL(src, page.url());
        if (url.origin === new URL(page.url()).origin) assets.add(url.href);
      }
    }
    for (const url of assets)
      expect((await page.request.get(url)).ok(), url).toBeTruthy();
  });
  for (const route of routes.slice(0, pages.length + 1)) {
    const path = route(lang);
    test("Accesibilidad y rendimiento · " + path, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForFunction(
        () => performance.getEntriesByName("first-contentful-paint").length > 0,
        undefined,
        { timeout: 5000 },
      );
      const metrics = await page.evaluate(() => {
        const entries = ["navigation", "resource"].flatMap(
          (type) =>
            performance.getEntriesByType(type) as PerformanceResourceTiming[],
        );
        return {
          bytes: entries.reduce((sum, e) => sum + e.encodedBodySize, 0),
          paint: performance.getEntriesByName("first-contentful-paint")[0]
            ?.startTime,
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      expect(metrics.overflow).toBe(false);
      expect(metrics.bytes).toBeGreaterThan(0);
      expect(metrics.bytes).toBeLessThan(2 * 1024 * 1024);
      expect(metrics.paint).toBeLessThan(3000);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      ).toEqual([]);
    });
  }
}
