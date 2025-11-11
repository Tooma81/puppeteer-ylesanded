import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/disappearing_elements');

const els = await page.$$('li');

console.log(els.length);

await browser.close();

