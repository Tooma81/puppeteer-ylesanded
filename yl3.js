import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/broken_images');

const brokenImages = await page.$$eval('img', imgs => 
  imgs.filter(img => img.naturalWidth === 0)
       .map(img => img.src)
);

console.log(brokenImages.length);

await browser.close();