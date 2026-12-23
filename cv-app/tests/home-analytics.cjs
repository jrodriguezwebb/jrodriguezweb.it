// Run against a local static export with Playwright and Chrome. See docs/home-analytics.md.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const origin = 'http://127.0.0.1:8794';

async function check(browser, locale) {
  const page = await browser.newPage({ viewport: { width: locale === 'es' ? 1360 : 390, height: 900 } });
  page.setDefaultTimeout(5000);
  let submissions = 0;
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    if (url.hostname === 'api.web3forms.com') {
      return route.fulfill({ json: { success: ++submissions === 2 } });
    }
    return route.abort();
  });
  const events = () => page.evaluate(() => (window.dataLayer || []).filter(item => item.event));
  const matching = async name => (await events()).filter(item => item.event === name);
  await page.goto(origin + '/' + locale + '/?subject=private_test');
  await page.locator('#cookie-notice .cookie-choice').last().click();
  await page.locator('.currency-switch').click();
  assert.deepEqual(await events(), []);
  await page.locator('#cookie-settings').click();
  await page.locator('#analytics-consent').check();
  await page.locator('#cookie-save').click();
  await page.waitForFunction(() => window.__jrwAnalyticsGranted);
  assert.equal((await matching('page_view')).length, 1);

  const first = page.locator('.service-link').first();
  const id = await first.getAttribute('data-service-id');
  await first.evaluate(link => link.closest('li').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForFunction(id => window.dataLayer.some(e =>
    e.event === 'service_impression' && e.service_id === id), id);
  // Keep the browser on the homepage while exercising the actual anchors.
  await page.evaluate(() => document.addEventListener('click', e => {
    if (e.target.closest('a')) e.preventDefault();
  }, true));
  const services = await page.locator('.service-link').evaluateAll(links => links.map(link => {
    link.click();
    return link.dataset.serviceId;
  }));
  const clicks = await matching('service_offer_open');
  assert.deepEqual(clicks.map(e => e.service_id), services);
  assert.ok(clicks.every(e => e.site_locale === locale && e.placement === 'services'));
  assert.equal((await matching('link_click')).length, 0);
  for (const kind of ['project', 'video']) {
    const tile = page.locator('[data-impression=' + kind + ']').first();
    await tile.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const itemId = await tile.getAttribute('data-' + kind + '-id');
    assert.ok(itemId);
    await page.waitForFunction(([kind, id]) => window.dataLayer.some(e =>
      e.event === kind + '_impression' && e[kind + '_id'] === id), [kind, itemId]);
    await page.locator('[data-analytics-event=' + kind + '_open]').first().click();
    assert.equal((await matching(kind + '_open'))[0][kind + '_id'], itemId);
    await page.keyboard.press('Escape');
  }
  assert.equal((await matching('video_open')).length, 1);
  await page.locator('.contact-section button').first().click();
  const form = page.locator('form[data-analytics-form="contact"]:visible');
  for (const name of ['name','email','subject','message']) {
    await form.locator('[name=' + name + ']').fill(name === 'email' ? 'private_test@example.org' : 'private_test');
  }
  assert.equal((await matching('form_start')).length, 1);
  const submit = form.locator('[type=submit]');
  await submit.click();
  await form.locator('[role=status]:not(:empty)').waitFor();
  assert.equal((await matching('generate_lead')).length, 0);
  await submit.click();
  await page.waitForFunction(() => window.dataLayer.some(e => e.event === 'generate_lead'));
  assert.equal((await matching('generate_lead')).length, 1);
  assert.ok(!JSON.stringify(await events()).includes('private_test'));
  await page.keyboard.press('Escape');
  await page.locator('#cookie-settings').click();
  await page.locator('#analytics-consent').uncheck();
  await page.locator('#cookie-save').click();
  await page.waitForFunction(() => !window.__jrwAnalyticsGranted);
  const before = await events();
  await page.locator('.currency-switch').click();
  await page.waitForTimeout(1200);
  assert.deepEqual(await events(), before);
  console.log(locale, services, [...new Set(before.map(e => e.event))]);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const locale of ['es','en']) await check(browser, locale);
  } finally {
    await browser.close();
  }
})();
