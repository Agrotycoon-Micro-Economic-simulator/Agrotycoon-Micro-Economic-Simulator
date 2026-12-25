const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

async function main() {
  const server = http.createServer((req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    } catch {
      res.writeHead(400).end("Bad request");
      return;
    }
    if (pathname === "/") pathname = "/index.html";
    const file = path.resolve(root, "." + pathname);
    if (!file.startsWith(root + path.sep) && file !== path.join(root, "index.html")) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(err.code === "ENOENT" ? 404 : 500).end("Not found");
        return;
      }
      res.writeHead(200, { "content-type": mime[path.extname(file)] || "application/octet-stream" });
      res.end(data);
    });
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(`${new URL(page.url()).pathname}: ${error.message}`));
    const baseUrl = `http://127.0.0.1:${server.address().port}`;

    const response = await page.goto(baseUrl, { waitUntil: "load" });
    assert.equal(response.status(), 200, "game homepage serves successfully");
    assert.equal(await page.title(), "Agrotycoon - Simulasi Ekonomi Desa");
    assert.equal(await page.locator("#onboard").isVisible(), true, "new player sees onboarding");

    await page.locator("#menuToggle").click();
    assert.equal(await page.locator("#sideMenu").evaluate(el => el.classList.contains("open")), true,
      "hamburger opens navigation");
    assert.equal(await page.locator("#menuToggle").getAttribute("aria-expanded"), "true");
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#sideMenu").evaluate(el => el.classList.contains("open")), false,
      "Escape closes navigation");

    let validationAlert = "";
    page.once("dialog", async dialog => {
      validationAlert = dialog.message();
      await dialog.accept();
    });
    await page.getByRole("button", { name: "Mulai Perjalanan" }).click();
    assert.match(validationAlert, /Isi nama Anda dulu/, "onboarding validates an empty player name");

    await page.locator("#inp-name").fill("Pemain E2E");
    await page.getByRole("button", { name: "Mulai Perjalanan" }).click();
    assert.equal(await page.locator("#ob-story").isVisible(), true, "valid name starts story");

    let clicks = 0;
    while (await page.locator("#onboard").count() > 0 && clicks < 30) {
      await page.getByRole("button", { name: /Lanjut/ }).click();
      clicks++;
    }
    assert.ok(clicks > 0 && clicks < 30, "story finishes within expected bounded slide count");
    assert.equal(await page.locator("#game").isVisible(), true, "game becomes visible after onboarding");
    assert.match(await page.locator("#s-gold").innerText(), /5\.000\.000/, "fresh save starts with configured cash");
    assert.ok(pageErrors.length === 0, `no uncaught browser exceptions: ${pageErrors.join("; ")}`);

    await page.reload({ waitUntil: "load" });
    assert.equal(await page.locator("#onboard").count(), 0, "completed onboarding is persisted");
    assert.equal(await page.locator("#game").isVisible(), true, "saved game loads after reload");
    assert.match(await page.locator("#d-text").innerText(), /Pemain E2E/, "saved player name is restored");
    assert.ok(pageErrors.length === 0, `no uncaught browser exceptions after reload: ${pageErrors.join("; ")}`);

    const menuLinks = await page.locator("#sideMenu a").evaluateAll(links => links.map(link => link.getAttribute("href")));
    for (const href of menuLinks) {
      const route = new URL(href, baseUrl);
      const pageResponse = await page.goto(route.href, { waitUntil: "load" });
      assert.equal(pageResponse.status(), 200, `menu page ${href} serves successfully`);
      assert.ok(pageErrors.length === 0, `no uncaught browser exceptions after opening ${href}: ${pageErrors.join("; ")}`);
    }

    await page.goto(baseUrl + "/stock.html", { waitUntil: "load" });
    assert.equal(await page.locator("#procurement-form").isVisible(), true, "stock page exposes the procurement form");
    assert.equal(await page.locator("#procurement-commodity option").count(), 60, "procurement selector exposes all 60 storage catalog commodities");
    await page.locator('[name="purchaseId"]').fill("PO-BROWSER-001");
    await page.locator('[name="supplierId"]').fill("SUP-BROWSER-001");
    await page.locator('[name="supplierName"]').fill("Supplier Test");
    await page.locator('[name="invoiceRef"]').fill("INV-BROWSER-001");
    await page.locator('[name="commodityId"]').selectOption("jagung");
    await page.locator('[name="quantity"]').fill("10");
    await page.locator('[name="unitPrice"]').fill("5000");
    await page.locator('[name="freightCost"]').fill("10000");
    await page.locator('[name="handlingCost"]').fill("5000");
    await page.locator('[name="paymentMode"]').selectOption("cash");
    await page.locator('#procurement-form button[type="submit"]').click();
    assert.match(await page.locator("#procurement-message").innerText(), /Penerimaan berhasil/,
      "cash procurement confirms receipt");
    let savedProcurement = await page.evaluate(() => {
      for (const key of Object.keys(localStorage)) {
        try { const value = JSON.parse(localStorage.getItem(key)); if (value && Array.isArray(value.procurementTransactions)) return value; } catch {}
      }
      return null;
    });
    assert.ok(savedProcurement, "procurement transaction is persisted in the game save");
    assert.equal(savedProcurement.gold, 4935000, "cash purchase reduces player cash by landed cost");
    assert.equal(savedProcurement.landSystem.inventory.jagung, 10, "received stock is reflected in aggregate inventory");
    assert.equal(savedProcurement.landSystem.inventoryCost.jagung, 65000, "landed cost is capitalized into inventory");
    assert.equal(savedProcurement.ledger.length > 0, true, "inventory receipt posts a journal row");
    await page.reload({ waitUntil: "load" });
    assert.match(await page.locator("#procurement-history").innerText(), /PO-BROWSER-001/,
      "purchase receipt history survives reload");
    assert.equal(await page.locator("#procurement-history tr").count(), 1,
      "reload does not duplicate the receipt");
    assert.ok(pageErrors.length === 0, `no uncaught browser exceptions on procurement page: ${pageErrors.join("; ")}`);
    await page.locator('[name="purchaseId"]').fill("PO-BROWSER-002");
    await page.locator('[name="supplierId"]').fill("SUP-BROWSER-002");
    await page.locator('[name="invoiceRef"]').fill("INV-BROWSER-002");
    await page.locator('[name="commodityId"]').selectOption("lele");
    await page.locator('[name="quantity"]').fill("2");
    await page.locator('[name="unitPrice"]').fill("10000");
    await page.locator('[name="freightCost"]').fill("0");
    await page.locator('[name="handlingCost"]').fill("0");
    await page.locator('[name="paymentMode"]').selectOption("supplier_credit");
    await page.locator('#procurement-form button[type="submit"]').click();
    assert.match(await page.locator("#procurement-message").innerText(), /Penerimaan berhasil/,
      "supplier-credit procurement confirms receipt");
    savedProcurement = await page.evaluate(() => {
      for (const key of Object.keys(localStorage)) {
        try { const value = JSON.parse(localStorage.getItem(key)); if (value && Array.isArray(value.procurementTransactions)) return value; } catch {}
      }
      return null;
    });
    assert.equal(savedProcurement.gold, 4935000, "supplier credit does not reduce cash");
    assert.equal(savedProcurement.finance.payablesTrade, 20000, "supplier credit increases trade payables");
    assert.equal(savedProcurement.accountingLedger.journals.length, 2, "both receipts persist in the double-entry ledger");
    assert.equal(savedProcurement.accountingLedger.journals[1].lines[1].accountCode, "2000",
      "supplier credit is credited to trade payables");
    await page.goto(baseUrl + "/akuntansi.html", { waitUntil: "load" });
    assert.match(await page.locator("#acc").innerText(), /Ledger Double-Entry Terstruktur/,
      "accounting page exposes the persistent accounting-core ledger");
    assert.match(await page.locator("#acc").innerText(), /Penerimaan pembelian lele/,
      "accounting page renders the supplier-credit procurement journal");
    assert.ok(pageErrors.length === 0, `no uncaught browser exceptions on accounting page: ${pageErrors.join("; ")}`);


    console.log(`PASS: browser smoke test covers onboarding/save-load plus all ${menuLinks.length} pages linked in the hamburger menu.`);
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
