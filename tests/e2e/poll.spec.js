const { test, expect } = require('@playwright/test');
const { openPortal } = require('./portal');

const PAGE = `<app-poll-response-form><mat-card><div class="question-wrapper"><table><thead><tr><th></th><th><b>რეაქტი</b></th></tr></thead>
<tbody><tr><td><b>კითხვა</b></td><td><div></div></td></tr></tbody></table></div></mat-card></app-poll-response-form>`;

test('survey cells carry their course name and stack on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await openPortal(page, PAGE, { url: '/poll-response/poll/1' });
  const cell = page.locator('app-poll-response-form tbody td').nth(1);
  await expect(cell).toHaveAttribute('data-sx-col', 'რეაქტი');
  await expect(cell).toHaveCSS('display', 'block');
});

test('the question takes a full line and every course field stays wide, whatever widths the portal sets', async ({ page }) => {
  await page.setViewportSize({ width: 1142, height: 857 });
  const cells = (tag, text) => `<${tag}>${text}</${tag}>`.repeat(6);
  const wide = '<style>table { table-layout: auto !important } th, td { min-width: 200px } td + td { width: 220px } .table-container { height: 300px; overflow: auto }</style>';
  await openPortal(page, `${wide}<app-poll-response-form><mat-card><div class="question-wrapper"><div class="table-container">
    <table><thead><tr><th></th>${cells('th', 'რეაქტი')}</tr></thead><tbody><tr><td>კითხვა</td>${cells('td', '<div>ვარიანტი</div>')}</tr></tbody></table>
    </div></div></mat-card></app-poll-response-form>`, { url: '/poll-response/poll/1' });
  const row = (await page.locator('tbody tr').boundingBox()).width;
  const widths = await page.locator('tbody td').evaluateAll(tds => tds.map(td => td.getBoundingClientRect().width));
  expect(widths[0]).toBeCloseTo(row, 0);
  for (const w of widths.slice(1)) expect(w).toBeGreaterThanOrEqual(240);
  const box = await page.locator('.table-container').evaluate(e => [e.scrollWidth, e.clientWidth]);
  expect(box[0]).toBeLessThanOrEqual(box[1]);
});
