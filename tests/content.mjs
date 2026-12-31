// Run with node tests/content.mjs after npm run build. No server or live CMS is used.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve(process.env.EXPORT_DIR || "out");
const origin = "https://academy.test";
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
async function check(en) {
  const errors = [];
  const ctx = await browser.newContext({
    reducedMotion: "reduce",
    serviceWorkers: "block",
    viewport: { width: en ? 1366 : 320, height: 850 },
  });
  ctx.setDefaultTimeout(30000);
  await ctx.route("**/*", async (route) => {
    const request = route.request();
    const u = new URL(request.url());
    const file = path.join(
      root,
      decodeURIComponent(u.pathname.slice(prefix.length)),
      u.pathname.endsWith("/") ? "index.html" : "",
    );
    if (
      request.method() !== "GET" ||
      u.origin !== origin ||
      !u.pathname.startsWith(prefix + "/") ||
      !file.startsWith(root + path.sep) ||
      !existsSync(file)
    ) {
      errors.push([request.method(), u.pathname]);
      return route.abort();
    }
    return route.fulfill({ path: file });
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  const t = (ar, eng) => (en ? eng : ar);
  const base = origin + prefix;
  const rootUrl = base + (en ? "/en/" : "/") + "admin/#";
  const modal = page.locator("dialog.cms-dialog");
  const save = modal.locator(".cms-dialog-foot .cms-primary");
  const find = page.locator(".cms-search input");
  const first = page.locator(".cms-item").first();
  const state = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem("fla-v2-content")));
  async function fit(label) {
    const issues = await page.evaluate(() => {
      return [
        document.documentElement,
        ...document.querySelectorAll(
          ".cms-root,.cms-dialog,.cms-dialog-body,.cms-toolbar,.cms-preview,.cms-editor-bar,.cms-preferences",
        ),
      ]
        .filter((x) => x.scrollWidth > x.clientWidth + 1)
        .map((x) => [x.className, x.scrollWidth, x.clientWidth]);
    });
    assert.deepEqual(issues, [], label + " overflows");
  }
  async function open(section, selector = ".cms-item") {
    await page.goto(rootUrl + section);
    await page
      .locator('.dash-sidebar a[aria-current][href="#' + section + '"]')
      .waitFor({ state: "attached" });
    await page.locator(selector).first().waitFor();
    await fit(section);
  }
  try {
    for (const section of [
      "pages",
      "services",
      "trainers",
      "projects",
      "partners",
      "news",
    ]) {
      await open(section);
      await first.click();
      await modal.locator(".cms-field input").first().waitFor();
      await fit(section + " editor");
      await modal.locator(".cms-dialog-head button").click();
    }
    await open("courses");
    await page.locator(".cms-toolbar .cms-primary").click();
    await save.click();
    await modal.getByRole("alert").waitFor();
    const title = t("دورة تجريبية", "Demo course");
    const other = t("Demo course", "دورة تجريبية");
    const titleField = modal.locator(".cms-field input").first();
    await titleField.fill(title);
    await modal
      .locator("textarea")
      .first()
      .fill(t("وصف تجريبي", "Sample course description"));
    await modal
      .locator("input[type=url]")
      .fill("http://example.invalid/course");
    await save.click();
    await modal.getByRole("alert").waitFor();
    await modal
      .locator("input[type=url]")
      .fill("https://example.invalid/course");
    await modal.locator(".cms-langs button[aria-pressed=false]").click();
    await titleField.fill(other);
    await modal
      .locator("textarea")
      .first()
      .fill(t("Sample course description", "وصف تجريبي"));
    await modal.locator(".cms-tabs button").last().click();
    assert.equal(await modal.locator(".cms-preview h3").innerText(), other);
    await fit("translated preview");
    await save.click();
    await modal.waitFor({ state: "detached" });
    assert.equal(await first.locator("strong").innerText(), title);
    const toggle = page.locator(".cms-toggle").first();
    assert.equal(await toggle.getAttribute("aria-pressed"), "false");
    await toggle.click();
    await page.locator(".cms-toolbar select").selectOption("published");
    await find.fill(other);
    assert.equal(await page.locator(".cms-item").count(), 1);
    assert.equal(await toggle.getAttribute("aria-pressed"), "true");
    await page.goto(base + (en ? "/" : "/en/") + "admin/#courses");
    assert.equal(await first.locator("strong").innerText(), other);
    await toggle.click();
    assert.equal(await toggle.getAttribute("aria-pressed"), "false");
    await open("seo");
    await find.fill(title);
    await first.click();
    const meta = t("عنوان البحث التجريبي", "Demo search title");
    await modal.locator(".cms-field input").first().fill(meta);
    await modal
      .locator("textarea")
      .first()
      .fill(t("وصف البحث", "Sample search result description"));
    assert.equal(await modal.locator(".cms-result h3").innerText(), meta);
    await modal.locator(".cms-dialog-body .cms-check input").uncheck();
    await save.click();
    await modal.waitFor({ state: "detached" });
    assert.equal(await first.locator("strong").innerText(), meta);
    assert.equal(await toggle.getAttribute("aria-pressed"), "false");
    await open("media", ".cms-asset");
    const upload = page.locator('.cms-toolbar input[type="file"]');
    await upload.setInputFiles({
      name: "fake.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("invalid"),
    });
    await page.locator(".cms-root [role=alert]").waitFor();
    await upload.setInputFiles(path.join(root, "academy-icon.png"));
    await modal.locator("input").first().fill("preview.png");
    await modal.locator("input").nth(1).fill("صورة تجريبية");
    await modal.locator("input").nth(2).fill("Example image");
    await fit("image dialog");
    await save.click();
    await modal.waitFor({ state: "detached" });
    await page.locator(".cms-toolbar select").selectOption("upload");
    assert.equal(await page.locator(".cms-asset").count(), 1);
    await page.locator(".cms-asset").click();
    await modal.locator(".cms-dialog-foot .cms-icon").click();
    await modal.locator(".cms-danger").click();
    await modal.waitFor({ state: "detached" });
    assert.equal((await state()).assets.length, 0);
    await open("settings", ".cms-preferences");
    const settings = page.locator(".cms-preferences");
    await settings
      .locator(".cms-picker select")
      .first()
      .selectOption("academy-logo");
    await settings.locator(".cms-tabs button").nth(1).click();
    await settings.locator("[type=email]").fill("demo@example.invalid");
    await settings.locator(".cms-tabs button").last().click();
    const links = settings.locator("input[type=url]");
    assert.equal(
      await links.nth(1).inputValue(),
      "https://example.invalid/course",
    );
    await links.first().fill("http://example.invalid");
    await settings.locator(".cms-primary").click();
    await settings.getByRole("alert").waitFor();
    await links.first().fill("https://example.invalid");
    await links.nth(1).fill("https://example.invalid/registration");
    await settings.locator(".cms-primary").click();
    const saved = await state();
    assert.equal(saved.settings.platform, "https://example.invalid");
    assert.equal(saved.settings.email, "demo@example.invalid");
    assert.equal(
      saved.items[0].registration,
      "https://example.invalid/registration",
    );
    assert.equal(saved.items[0][t("ar", "en")].seoTitle, meta);
    assert.equal(saved.items[0].noIndex, true);
    await page.reload();
    await settings.locator(".cms-tabs button").last().click();
    assert.equal(await links.first().inputValue(), "https://example.invalid");
    assert.deepEqual(errors, []);
    console.log(
      t("AR mobile", "EN desktop"),
      "CMS editing, languages, preview, publication, SEO, media and settings passed",
    );
  } catch (error) {
    console.error(t("AR", "EN"), page.url(), errors);
    throw error;
  } finally {
    await ctx.close();
  }
}
try {
  await check(false);
  await check(true);
} finally {
  await browser.close();
}
