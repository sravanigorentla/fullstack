import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const baseUrl = 'http://localhost:5173';
const outputDir = 'c:/Users/srava/OneDrive/Desktop/review1/figma-prototype';

const routes = [
    { path: '/', name: 'home.png', id: 'home' },
    { path: '/assessment', name: 'assessment.png', id: 'assessment' },
    { path: '/results', name: 'results.png', id: 'results' },
    { path: '/admin', name: 'dashboard.png', id: 'admin' },
];

const routeMap = {
    '/': 'home',
    '/assessment': 'assessment',
    '/results': 'results',
    '/admin': 'admin'
};

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    const screenData = {};

    for (const route of routes) {
        const url = `${baseUrl}${route.path}`;
        console.log(`Analyzing ${url}...`);
        try {
            await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

            // Extract clickable regions
            const clickables = await page.evaluate((rMap) => {
                const elements = Array.from(document.querySelectorAll('a, button, [role="button"]'));
                const regions = [];
                for (const el of elements) {
                    const rect = el.getBoundingClientRect();
                    // simple heuristic to guess destination
                    let dest = null;
                    if (el.tagName.toLowerCase() === 'a' && el.getAttribute('href')) {
                        const href = el.getAttribute('href');
                        dest = rMap[href] || null;
                    } else if (el.innerText.toLowerCase().includes('assessment') || el.innerText.toLowerCase().includes('next')) {
                        dest = 'assessment';
                    } else if (el.innerText.toLowerCase().includes('finish')) {
                        dest = 'results';
                    } else if (el.innerText.toLowerCase().includes('home')) {
                        dest = 'home';
                    } else if (el.innerText.toLowerCase().includes('admin')) {
                        dest = 'admin';
                    }

                    if (dest && rect.width > 0 && rect.height > 0) {
                        regions.push({
                            dest,
                            x: rect.x + window.scrollX,
                            y: rect.y + window.scrollY,
                            width: rect.width,
                            height: rect.height
                        });
                    }
                }

                // Add a large invisible fast-forward click to results from assessment (top left corner)
                if (window.location.pathname === '/assessment') {
                    regions.push({ dest: 'results', x: 0, y: 0, width: 250, height: 100 });
                }

                return regions;
            }, routeMap);

            screenData[route.id] = {
                image: route.name,
                regions: clickables
            };

        } catch (error) {
            console.error(`Error analyzing ${url}:`, error);
        }
    }

    await browser.close();

    // Generate HTML
    let html = `<!DOCTYPE html>
<html>
<head>
    <title>Figma Prototype Preview</title>
    <style>
        body { margin: 0; background: #1a1a1a; display: flex; justify-content: center; }
        #prototype-container { position: relative; box-shadow: 0 0 20px rgba(0,0,0,0.5); }
        img { display: block; max-width: 100%; height: auto; }
        .hotspot { position: absolute; cursor: pointer; background: rgba(99, 102, 241, 0.1); border: 2px solid rgba(99, 102, 241, 0.5); border-radius: 4px; transition: background 0.2s; }
        .hotspot:hover { background: rgba(99, 102, 241, 0.4); }
        .nav-hint { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.8); color: white; padding: 10px 20px; border-radius: 20px; font-family: sans-serif; pointer-events: none; opacity: 0.7; z-index: 999; }
    </style>
</head>
<body>
    <div id="prototype-container">
        <img id="prototype-img" src="home.png" alt="Prototype Screen">
        <div id="hotspots"></div>
    </div>
    
    <div class="nav-hint">Highlighted areas are clickable</div>
    
    <script>
        const screens = ${JSON.stringify(screenData)};
        
        function navigate(screenId) {
            if (!screens[screenId]) return;
            const screen = screens[screenId];
            document.getElementById('prototype-img').src = screen.image;
            
            const hotspotsContainer = document.getElementById('hotspots');
            hotspotsContainer.innerHTML = '';
            
            screen.regions.forEach(r => {
                const div = document.createElement('div');
                div.className = 'hotspot';
                div.style.left = r.x + 'px';
                div.style.top = r.y + 'px';
                div.style.width = r.width + 'px';
                div.style.height = r.height + 'px';
                div.onclick = () => navigate(r.dest);
                div.title = 'Go to ' + r.dest;
                hotspotsContainer.appendChild(div);
            });
            window.scrollTo(0,0);
        }
        
        // Start
        navigate('home');
    </script>
</body>
</html>`;

    fs.writeFileSync(path.join(outputDir, 'prototype.html'), html);
    console.log('prototype.html generated successfully.');
})();
