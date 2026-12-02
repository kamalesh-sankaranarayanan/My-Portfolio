import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Pass a temporary Playwright installation to keep test tooling out of the app bundle.
const { chromium } = await import(process.argv[2] ? pathToFileURL(resolve(process.argv[2])).href : 'playwright');
const baseURL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5176';
const output = join(tmpdir(), 'portfolio-browser-check', 'screenshots');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`${message.text()} ${message.location().url}`); });
  await page.goto(baseURL);
  await page.getByRole('heading', { name: 'Kamalesh Sankaranarayanan', exact: true }).waitFor();
  assert.equal(await page.locator('.project-card').count(), 7);
  assert.equal(await page.locator('.certificate-card').count(), 8);
  const command = page.getByRole('textbox', { name: 'Portfolio command' });
  for (const value of ['help', 'whoami', 'projects', 'resume', 'unknown', 'clear']) {
    await command.fill(value);
    await command.press('Enter');
    assert.ok((await page.locator('.terminal-result').innerText()).trim());
  }
  await page.getByRole('button', { name: 'Explore Spring Boot projects', exact: true }).click();
  assert.equal(await page.locator('.project-card').count(), 1);
  assert.match(await page.locator('.project-card').innerText(), /IntelliStream/);
  await page.locator('.technical-details summary').click();
  assert.equal(await page.locator('.architecture-flow li').count(), 6);
  await page.getByRole('button', { name: 'All', exact: true }).click();
  assert.equal(await page.locator('.project-card').count(), 7, 'All must clear the skill search');
  await page.getByRole('searchbox').fill('IntelliStream');
  await page.getByRole('button', { name: 'Show all projects', exact: true }).click();
  assert.equal(await page.locator('.project-card').count(), 7);
  await page.getByRole('searchbox').fill('IntelliStream');
  await page.getByRole('navigation').getByRole('link', { name: 'Projects', exact: true }).click();
  assert.equal(await page.locator('.project-card').count(), 7, 'Project navigation must reset filters');
  await page.getByRole('searchbox').fill('not-a-project');
  await page.getByRole('button', { name: 'Reset filters' }).click();
  assert.equal(await page.locator('.project-card').count(), 7);
  await page.getByRole('button', { name: 'Live demos', exact: true }).click();
  assert.equal(await page.locator('.project-card').count(), 4);
  await page.getByRole('button', { name: 'Repository / concept', exact: true }).click();
  assert.equal(await page.locator('.project-card').count(), 3);
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('.copy-status')?.textContent?.trim());
  assert.match(await page.locator('.copy-status').innerText(), /copied|Clipboard unavailable/);
  const resume = await page.request.get(`${baseURL}/resume.pdf?v=20261202`);
  assert.equal(resume.status(), 200);
  assert.deepEqual(await resume.body(), await readFile('public/resume.pdf'));
  const assetLinks = await page.locator('a[href^="/certificates/"]').evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')))]);
  for (const link of assetLinks) {
    const response = await page.request.get(`${baseURL}${link}`);
    assert.equal(response.status(), 200, link);
    assert.ok(!response.headers()['content-type'].includes('text/html'), link);
  }
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseURL);
    await page.locator('h1').waitFor();
    await page.waitForTimeout(750);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}`);
    if (width < 980) {
      await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      await page.getByRole('navigation').getByRole('link', { name: 'Projects', exact: true }).click();
      assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
      await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
    }
    for (const section of ['top', 'projects', 'certificates', 'contact']) {
      await page.locator(`#${section}`).evaluate((element) => element.scrollIntoView({ block: 'start' }));
      await page.waitForTimeout(700);
      await page.screenshot({ path: join(output, `${width}-${section}.png`) });
    }
    assert.equal(await page.locator('.certificate-preview img').count(), 8);
    for (const card of await page.locator('.project-card, .certificate-card').all()) {
      await card.scrollIntoViewIfNeeded();
      assert.equal(await card.evaluate((element) => getComputedStyle(element).opacity), '1');
    }
    await page.waitForFunction(() => [...document.querySelectorAll('.certificate-preview img')].every((image) => image.complete && image.naturalWidth > 0));
    assert.ok(await page.locator('body').evaluate((body) => getComputedStyle(body).cursor !== 'none'));
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(baseURL);
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('.hero-copy').evaluate((element) => getComputedStyle(element).opacity), '1');
  assert.equal(await page.locator('.tech-traces i').first().evaluate((element) => getComputedStyle(element).animationName), 'trace-travel');
  await page.getByRole('button', { name: 'Pause motion', exact: true }).click();
  assert.equal(await page.locator('.tech-traces i').first().evaluate((element) => getComputedStyle(element).animationName), 'none');
  await page.getByRole('button', { name: 'Enable motion', exact: true }).click();
  assert.deepEqual(errors, []);
  console.log(`PASS: project filters, terminal, skill links, architecture, clipboard feedback, mobile menu, resume, certificates, images, responsive widths, reduced motion, and console. Screenshots: ${output}`);
} finally {
  await browser.close();
}
