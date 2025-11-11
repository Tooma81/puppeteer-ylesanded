import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/checkboxes');

await page.$$eval('input[type="checkbox"]', checkboxes => {
    checkboxes.forEach(box => {
        if (!box.checked) box.click(); // simulate user click if not checked
    });
});

await browser.close();