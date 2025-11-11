import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/abtest');

const text = await page.$eval('h3', el => el.textContent);

console.log(text);

await browser.close();
