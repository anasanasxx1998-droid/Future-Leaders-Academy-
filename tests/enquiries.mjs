// Run with node tests/enquiries.mjs after npm run build.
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
const errors = [];
const reference = /^FLA-\d{6}$/;
const types = [
  "general",
  "training",
  "capacity",
  "vocational",
  "consulting",
  "equipment",
  "venues",
  "logistics",
  "centres",
  "quote",
  "partners",
  "students",
];

async function check(en) {
  const ctx = await browser.newContext({
    reducedMotion: "reduce",
    serviceWorkers: "block",
    viewport: { width: en ? 1366 : 320, height: 900 },
  });
  // Serve only files in this export. Treat any attempted submission as a failure.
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
      !existsSync(file)
    ) {
      errors.push([req.method(), u.pathname]);
      return route.abort();
    }
    await route.fulfill({ path: file });
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  page.on("pageerror", (error) => errors.push(error.message));
  const base = origin + prefix + (en ? "/en/" : "/");
  await page.goto(base + "request/#quote");
  const choose = page.locator(".choose-type select");
  // The hash takes effect on hydration, after the static default is replaced.
  await page
    .locator(".request-heading h3")
    .filter({ hasText: en ? "financial" : "مالي" })
    .waitFor();
  assert.deepEqual(
    await choose
      .locator("option")
      .evaluateAll((opts) => opts.map((o) => o.value).sort()),
    [...types].sort(),
  );
  const form = page.locator(".formbox form");
  const codes = [];
  const demo = en ? "Demo User" : "متدرب تجريبي";
  const quantity = en ? "12" : "١٢";
  const values = {
    "field-phone": en ? "+967 770 000 000" : "+٩٦٧ ٧٧٠ ٠٠٠ ٠٠٠",
    "field-count": quantity,
    "field-quantity": quantity,
  };
  for (const type of types) {
    await choose.selectOption(type);
    assert.equal(new URL(page.url()).hash, "#" + type);
    const submit = form.getByRole("button");
    await submit.click();
    await form.getByRole("alert").waitFor();
    assert.equal(
      await page.evaluate(() => document.activeElement.id),
      "field-name",
      type,
    );
    for (const input of await form.locator("input").all()) {
      const id = await input.getAttribute("id");
      await input.fill(values[id] ?? demo);
    }
    for (const select of await form.locator("select").all())
      await select.selectOption({ index: 1 });
    await form.locator("textarea").fill(demo);
    assert.equal(await form.locator("[aria-invalid=true]").count(), 0, type);
    await submit.click();
    const code = await page.locator(".result strong").innerText();
    assert.match(code, reference);
    codes.push(code);
    await page.locator(".start-over").click();
    assert.equal(await form.locator("#field-name").inputValue(), "");
  }
  const saved = await page.evaluate(() => Object.entries(sessionStorage));
  for (const [key, value] of saved) {
    assert.match(key, reference);
    assert.equal(value, "demo");
  }
  await page.goto(base + "students/#tracking");
  const track = async (code, state) => {
    await page.locator(".tracker input").fill(code);
    await page.locator(".tracker button").click();
    await page.locator(".tracker p." + state).waitFor();
  };
  await track("oops", "invalid");
  await track("FLA-000000", "missing");
  for (const code of codes) await track(code.toLowerCase(), "found");
  assert.match(
    await page.locator(".tracker p").innerText(),
    en ? /completed/ : /اكتمل/,
  );
  console.log(
    en ? "EN" : "AR",
    codes.length,
    "forms and same-tab tracking passed",
  );
  await ctx.close();
}

try {
  await check(false);
  await check(true);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
