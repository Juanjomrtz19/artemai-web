import { test, expect } from "@playwright/test";
import { languages } from "../src/i18n/site";

for (const lang of languages) {
  test("Vídeo de portada · " + lang, async ({ page }) => {
    await page.route("https://www.youtube-nocookie.com/**", (route) =>
      route.fulfill({ contentType: "text/html", body: "" }),
    );
    await page.goto("/" + lang + "/");
    const trigger = page.locator("a.film");
    const frame = page.locator("#film-player iframe");
    await expect(trigger).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=AzRFD4ymIBo",
    );
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      expect(
        await trigger.evaluate((el) => el.scrollWidth <= el.clientWidth),
      ).toBe(true);
      await expect(frame).not.toHaveAttribute("src");
      await trigger.focus();
      await page.keyboard.press("Enter");
      await expect(frame).toBeVisible();
      await expect(frame).toHaveAttribute(
        "src",
        /^https:\/\/www\.youtube-nocookie\.com\/embed\/AzRFD4ymIBo\?/,
      );
      await page.keyboard.press("Escape");
      await expect(frame).not.toHaveAttribute("src");
      await expect(trigger).toBeFocused();
    }
  });
}
