const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: false,
    args: ['--disable-blink-features=AutomationControlled'],
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  const page = await context.newPage();
  const api = [];
  page.on('response', async (r) => {
    if (r.url().includes('api.web3forms.com')) {
      let body = '';
      try {
        body = (await r.text()).slice(0, 300);
      } catch {}
      api.push({ status: r.status(), type: r.headers()['content-type'], body });
    }
  });
  await page.goto('https://deepwork.rajatmalik.dev/contact/', {
    waitUntil: 'load',
    timeout: 90000,
  });
  await page.waitForTimeout(5000);
  await page.fill('#name', 'Delivery check');
  await page.fill('#email', 'contact@rajatmalik.dev');
  await page.selectOption('#topic', 'Something else');
  await page.fill(
    '#message',
    'Automated delivery check from the site owner tooling. Please ignore.',
  );
  for (const frame of page.frames()) {
    if (!frame.url().includes('hcaptcha.com')) continue;
    try {
      const box = await frame.$('#checkbox');
      if (box) {
        await box.click({ timeout: 5000 });
        console.log('clicked captcha checkbox');
      }
    } catch (e) {
      console.log('click err', e.message.split('\n')[0]);
    }
  }
  await page.waitForTimeout(12000);
  const token = await page.$eval('[name="h-captcha-response"]', (el) => el.value).catch(() => '');
  console.log('token length', token.length);
  if (token) {
    await page.click('.form__submit');
    await page.waitForTimeout(10000);
    console.log(
      'STATUS',
      await page.$eval('[data-form-status]', (el) => el.textContent.trim()).catch(() => 'none'),
    );
  }
  console.log('API', JSON.stringify(api, null, 2));
  await browser.close();
})();
