import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/dropdown');

await page.select('#dropdown', '2');

const selectedValue = await page.$eval('#dropdown', el => el.value);

if (selectedValue == 2) {
    console.log('Teine valik on valitud')
}

await browser.close();
