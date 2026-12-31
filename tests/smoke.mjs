import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Net Beta-Adjusted Exposure Calculator | Eleanor Ridge");
  assert.equal(await page.locator("#result").innerText(), "$14,000.00");
  assert.equal(await page.locator("#gross").innerText(), "Gross beta exposure: $28,000.00");
  assert.equal(await page.locator("#hedge").innerText(), "Assumed hedge offset: $14,000.00");
  assert.equal(await page.locator("#portfolio-share").innerText(), "Net exposure / portfolio: 14.00%");

  await page.locator("#d").fill("0");
  assert.equal(await page.locator("#result").innerText(), "$28,000.00");
  await page.locator("#b").fill("-0.5");
  assert.equal(await page.locator("#result").innerText(), "-$10,000.00");
  await page.locator("#d").fill("101");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");
  await page.locator("#d").fill("50");
  await page.locator("#c").fill("0");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#portfolio-share").isVisible());
  console.log("Beta exposure smoke test passed: baseline net exposure, zero hedge, negative beta, invalid hedge, invalid portfolio, and mobile visibility.");
} finally {
  await browser.close();
}
