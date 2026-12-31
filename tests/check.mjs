import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const root = path.resolve("out");
const paths = fs
  .readdirSync(root, { recursive: true })
  .filter(
    (x) =>
      x.endsWith("index.html") && !x.startsWith("404/") && !x.startsWith("_"),
  )
  .map((x) => "/" + x.slice(0, -10));
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = "https://academy.test";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const errors = [];
const ctx = await browser.newContext({ reducedMotion: "reduce" });
await ctx.route("**/*", async (route) => {
  const u = new URL(route.request().url());
  if (u.origin !== origin) return route.abort();
  if (!u.pathname.startsWith(prefix + "/")) {
    errors.push(u.pathname);
    return route.abort();
  }
  const file = path.join(
    root,
    decodeURIComponent(u.pathname.slice(prefix.length)),
    u.pathname.endsWith("/") ? "index.html" : "",
  );
  if (!file.startsWith(root + "/") || !fs.existsSync(file)) {
    errors.push(file);
    return route.abort();
  }
  await route.fulfill({ path: file });
});
const page = await ctx.newPage();
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text().slice(0, 150));
});
page.setDefaultTimeout(15000);
const open = async (url) => {
  await page.goto(origin + prefix + url);
  await page.evaluate(() => document.fonts.ready);
};
try {
  for (const width of [1440, 390, 1101, 768, 320]) {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    if (process.env.CAPTURE) {
      for (const [url, name] of [
        ["/", "home"],
        ["/en/", "english"],
        ["/training/", "catalog"],
        ["/training/excel/", "course"],
        ["/request/", "form"],
      ]) {
        await open(url);
        await page.screenshot({
          path: process.env.CAPTURE + "/" + name + width + ".png",
        });
      }
    }
  }
  if (!process.env.FAST) {
    let checked = 0;
    for (const url of paths) {
      await open(url);
      for (const width of [320, 375, 810, 1141, 1366]) {
        await page.setViewportSize({ width, height: 900 });
        const issues = await page.evaluate((prefix) => {
          const issues = [];
          if (document.documentElement.scrollWidth > innerWidth + 1)
            issues.push("overflow " + document.documentElement.scrollWidth);
          if (document.querySelectorAll("h1").length !== 1)
            issues.push("heading");
          if (
            document.documentElement.lang !==
            (location.pathname.startsWith(prefix + "/en/") ? "en" : "ar")
          )
            issues.push("lang");
          for (const x of document.images)
            if (x.complete && !x.naturalWidth) issues.push(x.src);
          for (const a of document.links) {
            if (a.host !== location.host) continue;
            if (
              !a.closest(".dashboard") &&
              a.pathname === location.pathname &&
              a.hash &&
              !document.getElementById(a.hash.slice(1))
            )
              issues.push(a.hash);
          }
          return {
            issues,
            links: Array.from(document.links)
              .filter((a) => a.origin === location.origin)
              .map((a) => a.pathname),
          };
        }, prefix);
        for (const a of issues.links)
          if (
            !a.startsWith(prefix + "/") ||
            !paths.includes(a.slice(prefix.length))
          )
            errors.push("bad link " + a);
        if (issues.issues.length) errors.push([url, width, issues.issues]);
      }
      if (++checked % 20 === 0 || checked === paths.length)
        console.log("checked", checked, "/", paths.length, "at 5 widths");
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await open("/");
  await page
    .locator('.site-find[data-ready="true"]')
    .waitFor({ state: "attached" });
  await page.click(".open-find");
  await page.fill(".site-find input", "Advanced Excel");
  assert.equal(
    await page.locator(".find-links a").first().getAttribute("href"),
    prefix + "/training/excel/",
  );
  await page.keyboard.press("Escape");
  await page.click(".goals button:nth-child(2)");
  assert.equal(
    await page.getAttribute(".goal-link", "href"),
    prefix + "/services/capacity/",
  );
  await page.click(".controls>button:nth-child(2)");
  await page.locator("h1").filter({ hasText: "نطوّر" }).waitFor();
  await page.click(".tools button");
  await page.click('nav button:has-text("البرامج")');
  await page.click(`.mega a:visible[href="${prefix}/training/"]`);
  await page.click(".folio-selector button:nth-child(2)");
  assert.equal(
    await page.getAttribute(".folio-poster", "href"),
    prefix + "/training/english/",
  );
  await page.fill(".filters input", "إكسل");
  assert.equal(await page.locator(".card").count(), 1);
  await page.fill(".filters input", "");
  await page.locator(".filters select").nth(1).selectOption({ label: "دبلوم" });
  assert.equal(await page.locator(".card").count(), 1);
  await page.click(".card a");
  await page.click(".mast .button");
  await page.click("form button");
  await page.locator("form [role=alert]").waitFor();
  await page.locator("form input").first().fill("طالب تجريبي");
  await page.fill("input[type=tel]", "770000000");
  await page.locator("form select").last().selectOption({ index: 1 });
  await page.fill("textarea", "تجربة طلب");
  await page.click("form button");
  const code = await page.locator(".result strong").innerText();
  await open("/students/");
  await page.fill(".tracker input", code);
  await page.click(".tracker button");
  assert.match(await page.innerText(".tracker p"), /اكتمل/);
  await open("/services/centres/");
  await page.click(".plans button:nth-child(2)");
  await page.click(".dark .button");
  assert.match(await page.inputValue("textarea"), /ورشة مهنية/);
  await open("/en/request/#quote");
  await page.waitForSelector('.formbox h3:has-text("financial")');
  await open("/projects/food-for-training/");
  await page.click(".regions button:last-child");
  await page.locator(".reach-map text").filter({ hasText: "مأرب" }).waitFor();
  await page.click(".gallery button:first-child");
  await page.click("dialog.lightbox[open] button:last-child");
  await page.click(".language");
  await page.locator("html[lang=en]").waitFor({ state: "attached" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await open("/en/");
  await page
    .locator('.site-find[data-ready="true"]')
    .waitFor({ state: "attached" });
  await page.keyboard.press("Control+k");
  await page.fill(".site-find input", "المحاسبة");
  await page.keyboard.press("Enter");
  await page.waitForURL(origin + prefix + "/en/training/accounts/");
  await open("/en/news/pricing/");
  await page.locator("#exercise-input").press("ArrowRight");
  assert.equal(await page.inputValue("#exercise-input"), "31");
  console.log("flows OK", errors.length, errors.slice(0, 10));
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
}
