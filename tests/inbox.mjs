// Run with node tests/inbox.mjs after npm run build.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const root = path.resolve(process.env.EXPORT_DIR || "out");
const origin = "https://academy.test";
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const errors = [];
const ctx = await browser.newContext({
  reducedMotion: "reduce",
  serviceWorkers: "block",
  acceptDownloads: true,
});
await ctx.route("**/*", async (route) => {
  const req = route.request();
  const u = new URL(req.url());
  const file = path.join(
    root,
    decodeURIComponent(u.pathname.slice(prefix.length)),
    u.pathname.endsWith("/") ? "index.html" : "",
  );
  if (
    req.method() !== "GET" ||
    u.origin !== origin ||
    !u.pathname.startsWith(prefix + "/") ||
    !file.startsWith(root + path.sep) ||
    !fs.existsSync(file)
  ) {
    errors.push([req.method(), u.pathname]);
    return route.abort();
  }
  await route.fulfill({ path: file });
});
const page = await ctx.newPage();
page.on("pageerror", (e) => errors.push(e.message));
const open = async (url) => {
  await page.goto(origin + prefix + url);
  await page.evaluate(() => document.fonts.ready);
};
try {
  const click = (sel) => page.locator(sel).first().click(),
    fill = (sel, v) => page.locator(sel).first().fill(v);
  const checkWidth = async (title) => {
    const report = await page.evaluate(() => ({
      general: document.documentElement.scrollWidth - innerWidth,
      body: document.body.scrollWidth - innerWidth,
      children: [...document.querySelectorAll(".inbox-root *")]
        .filter(
          (e) =>
            e.clientWidth &&
            e.clientWidth < e.scrollWidth - 2 &&
            !["SELECT", "INPUT", "TEXTAREA", "THEAD"].includes(e.nodeName),
        )
        .map((e) => [e.tagName, e.className, e.clientWidth, e.scrollWidth]),
    }));
    if (report.general || report.body || report.children.length)
      console.log("overflows", title, JSON.stringify(report));
    assert(report.general <= 0 && report.body <= 0, title);
    assert.deepEqual(report.children, [], title);
  };
  const capture = async (name) => {
    await page.evaluate(() => document.fonts.ready);
    await checkWidth(name);
    if (process.env.INBOX_SHOTS)
      await page.screenshot({
        path: path.join(process.env.INBOX_SHOTS, "inbox-" + name + ".jpg"),
        type: "jpeg",
        quality: 82,
      });
  };
  const total = async (n) => {
    await page.locator(".inbox-table tbody tr").first().waitFor();
    assert.equal(await page.locator(".inbox-table tbody tr").count(), n);
  };
  const profile = async (role) => {
    await page.locator(".dash-profile select").selectOption(role);
    await page.locator(".dash-grid").waitFor();
  };
  const go = async (hash) => {
    await page.evaluate((h) => {
      location.hash = h;
    }, hash);
  };
  page.setDefaultTimeout(30000);
  await page.setViewportSize({ width: 1440, height: 980 });
  await open("/admin/#requests");
  await total(12);
  await capture("requests");
  const filters = page.locator(".inbox-tools select");
  await filters.nth(0).selectOption({ index: 1 });
  await total(4);
  await filters.nth(1).selectOption({ index: 1 });
  await total(4);
  await filters.nth(2).selectOption("new");
  await total(1);
  await click(".inbox-counter button");
  await total(12);
  await fill(".inbox-search input", "١٠٤٢");
  await total(1);
  const waitfile = page.waitForEvent("download");
  await click(".inbox-top button");
  const dl = await waitfile;
  const csv = fs.readFileSync(await dl.path(), "utf8");
  assert(csv.startsWith("\ufeff"));
  assert(csv.includes("FLA-1042"));
  assert(!csv.includes("FLA-1041"));
  assert(csv.includes("\r\n"));
  assert(csv.includes("'+967"));
  await click(".inbox-table a");
  await page.locator(".inbox-columns").waitFor();
  await capture("detail");
  await page.locator(".inbox-form select").selectOption("processing");
  await fill(".inbox-form textarea", "Private demo note");
  await click(".inbox-form button");
  await page.locator(".inbox-confirm").waitFor();
  const wa = await page.locator(".inbox-bottom a").getAttribute("href");
  assert(wa.startsWith("https://wa.me/?text="));
  assert(!decodeURIComponent(wa).includes("Private demo note"));
  await click(".inbox-back");
  await total(1);
  await open("/en/admin/#requests/FLA-1042");
  await page.locator(".inbox-activity li p").waitFor();
  assert.equal(
    await page.locator(".inbox-form select").inputValue(),
    "processing",
  );
  assert.equal(
    await page.locator(".inbox-activity li p").innerText(),
    "Private demo note",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await capture("mobile-detail");
  await go("notifications");
  await page.locator(".inbox-notifications").waitFor();
  await capture("mobile-notifications");
  assert.equal(await page.locator(".inbox-notice-tools b").innerText(), "2");
  await click(".inbox-notice-tools .inbox-text");
  assert.equal(await page.locator(".inbox-notice-tools b").innerText(), "0");
  await click(".inbox-top button");
  assert.equal(await page.locator(".inbox-notice-tools b").innerText(), "1");
  await profile("courses");
  await go("notifications");
  await page.locator(".inbox-notifications").waitFor();
  assert.equal(await page.locator(".inbox-notice-tools b").innerText(), "2");
  assert.equal(await page.locator(".inbox-notifications li").count(), 4);
  await click(".inbox-notice-tools button[aria-pressed=false]");
  assert.equal(await page.locator(".inbox-notifications li").count(), 2);
  await click(".inbox-notifications button");
  assert.equal(await page.locator(".inbox-notice-tools b").innerText(), "1");
  await go("requests");
  await total(4);
  await capture("mobile-training");
  await go("requests/FLA-1041");
  await page.locator(".inbox-empty").waitFor();
  await profile("logistics");
  await go("requests");
  await total(5);
  await capture("mobile-logistics");
  await profile("editor");
  assert.equal(
    await page.locator(".dash-sidebar a[href='#requests']").count(),
    0,
  );
  await profile("manager");
  await go("requests");
  await total(13);
  await profile("vendor");
  await go("notifications");
  await page.locator(".inbox-empty").waitFor();
  await profile("owner");
  await go("users");
  await page.locator(".inbox-users").waitFor();
  await capture("mobile-users");
  await click(".inbox-top button");
  await page.locator(".inbox-dialog").waitFor();
  await capture("mobile-editor");
  await fill(".inbox-dialog input", "Training Staff");
  await page.locator(".inbox-scope input").nth(1).check();
  await click(".inbox-actions button[type=submit]");
  await page.locator(".inbox-confirm").waitFor();
  const value = await page
    .locator(".dash-profile option")
    .last()
    .getAttribute("value");
  await profile(value);
  await go("requests");
  await total(3);
  await profile("owner");
  for (const width of [320, 768, 1100, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of ["/admin/", "/en/admin/"]) {
      for (const [section, sel] of [
        ["requests", ".inbox-table"],
        ["users", ".inbox-users"],
        ["notifications", ".inbox-notifications"],
        ["requests/FLA-1041", ".inbox-columns"],
      ]) {
        await open(locale + "#" + section);
        await page.locator(sel).waitFor();
        await checkWidth(locale + section + " @ " + width);
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    "Inbox, permissions, notifications, export, and locale checks passed",
  );
} finally {
  await browser.close();
}
