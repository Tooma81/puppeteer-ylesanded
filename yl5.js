import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({
  headless: false,           // Näita brauserit
  defaultViewport: null,     // Täisekraani vaade
  args: ['--start-maximized'] // Algab maksimeeritud aknaga
});

const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/context_menu');

page.on('dialog', async dialog => {
  console.log('Hoiatusakna tekst:', dialog.message());
  await dialog.accept();  // või dialog.dismiss()
});

await page.click('#hot-spot', { button: 'right' });

await browser.close();
