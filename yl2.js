import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

// Lisa 2 nuppu 
await page.click('button');
await page.click('button');

const buttons = await page.$$eval('.added-manually', els => els.length);

// Kontrolli nuppude arvu
if (buttons == 2) {
    console.log('2 buttons created');
}

// Eemalda 1 nupp
await page.click('.added-manually');

await browser.close();