import puppeteer from 'puppeteer';
import path from 'path';

const baseUrl = 'http://localhost:5173';
const outputDir = 'c:/Users/srava/OneDrive/Desktop/review1/figma-prototype';

const routes = [
    { path: '/', name: 'home.png' },
    { path: '/assessment', name: 'assessment.png' },
    { path: '/results', name: 'results.png' },
    { path: '/admin', name: 'dashboard.png' },
];

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    for (const route of routes) {
        const url = `${baseUrl}${route.path}`;
        console.log(`Capturing ${url}...`);
        try {
            await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
            await page.screenshot({ path: path.join(outputDir, route.name), fullPage: true });
            console.log(`Saved screenshot to ${route.name}`);
        } catch (error) {
            console.error(`Error capturing ${url}:`, error);
        }
    }

    await browser.close();
})();
