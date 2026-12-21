import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('D:/02_DuAnCode/kienora-studio/node_modules/playwright');

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SHOT_DIR = 'D:/tmp/pixel-qa';
fs.mkdirSync(SHOT_DIR, { recursive: true });

const ROUTES = ['/', '/ve-chung-toi', '/quy-trinh-bao-hanh', '/cac-loi-thuong-gap', '/lien-he'];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 }
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        if (fs.existsSync(filePath + '.html')) {
          filePath = filePath + '.html';
        } else {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function scanForLegacyStrings() {
  const filesToScan = [
    'index.html',
    've-chung-toi.html',
    'quy-trinh-bao-hanh.html',
    'cac-loi-thuong-gap.html',
    'lien-he.html',
    'assets/css/main.css',
    'assets/js/config.js',
    'assets/js/main.js',
    'llms.txt',
    'robots.txt',
    'sitemap.xml'
  ];
  const badPattern = /ladipage|ladicdn|ladi-/i;
  const hits = [];
  for (const rel of filesToScan) {
    const full = path.join(ROOT, rel);
    const text = fs.readFileSync(full, 'utf8');
    const match = text.match(badPattern);
    if (match) hits.push(`${rel}: matched "${match[0]}"`);
  }
  return hits;
}

async function main() {
  const errors = [];

  const legacyHits = scanForLegacyStrings();
  if (legacyHits.length) {
    errors.push(`Legacy LadiPage strings found: ${legacyHits.join('; ')}`);
  }

  const { server, baseUrl } = await startServer();
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();

      for (const route of ROUTES) {
        const consoleErrors = [];
        const failedRequests = [];

        const onConsole = (msg) => {
          if (msg.type() === 'error') consoleErrors.push(msg.text());
        };
        const onResponse = (res) => {
          if (res.status() >= 400 && !res.url().includes('fonts.g')) {
            failedRequests.push(`${res.status()} ${res.url()}`);
          }
        };

        page.on('console', onConsole);
        page.on('response', onResponse);

        const resp = await page.goto(baseUrl + route, { waitUntil: 'networkidle' });
        if (!resp || resp.status() !== 200) {
          errors.push(`[${vp.name}] ${route}: HTTP ${resp ? resp.status() : 'null'}`);
        }

        // Scroll through images so loading="lazy" images actually load and can be verified
        await page.evaluate(async () => {
          const imgs = Array.from(document.querySelectorAll('img'));
          for (const img of imgs) {
            img.scrollIntoView({ behavior: 'instant', block: 'center' });
            if (!img.complete) {
              await new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
                setTimeout(resolve, 3000);
              });
            }
          }
          window.scrollTo(0, 0);
        });

        const metrics = await page.evaluate(() => {
          const overflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
          const h1s = Array.from(document.querySelectorAll('h1'));
          const imgs = Array.from(document.querySelectorAll('img'));
          const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
          const missingAlt = imgs.filter((i) => !(i.getAttribute('alt') || '').trim()).map((i) => i.getAttribute('src'));
          const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
          const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
          let ldValid = ldScripts.length > 0;
          for (const s of ldScripts) {
            try {
              JSON.parse(s.textContent || '');
            } catch {
              ldValid = false;
            }
          }
          const msb = document.querySelector('.mobile-sticky-bar');
          const msbVisible = msb ? getComputedStyle(msb).display !== 'none' : false;
          const desktopFloat = document.querySelector('.desktop-float');
          const floatVisible = desktopFloat ? getComputedStyle(desktopFloat).display !== 'none' : false;

          return {
            overflowX,
            h1Count: h1s.length,
            hasHeader: !!document.querySelector('header'),
            hasMain: !!document.querySelector('main'),
            hasFooter: !!document.querySelector('footer'),
            imgCount: imgs.length,
            brokenImgs,
            missingAlt,
            canonical,
            ldValid,
            msbVisible,
            floatVisible
          };
        });

        if (metrics.overflowX > 1) errors.push(`[${vp.name}] ${route}: horizontal overflow ${metrics.overflowX}px`);
        if (metrics.h1Count !== 1) errors.push(`[${vp.name}] ${route}: expected 1 h1, got ${metrics.h1Count}`);
        if (!metrics.hasHeader || !metrics.hasMain || !metrics.hasFooter) {
          errors.push(`[${vp.name}] ${route}: missing semantic landmark`);
        }
        if (metrics.brokenImgs.length) errors.push(`[${vp.name}] ${route}: broken imgs ${metrics.brokenImgs.join(', ')}`);
        if (metrics.missingAlt.length) errors.push(`[${vp.name}] ${route}: missing alt ${metrics.missingAlt.join(', ')}`);
        if (!metrics.canonical.startsWith('https://trambaohanhsony.com/')) {
          errors.push(`[${vp.name}] ${route}: invalid canonical "${metrics.canonical}"`);
        }
        if (!metrics.ldValid) errors.push(`[${vp.name}] ${route}: missing or invalid JSON-LD`);
        if (vp.name === 'mobile' && !metrics.msbVisible) {
          errors.push(`[${vp.name}] ${route}: mobile sticky bar should be visible`);
        }
        if (vp.name === 'desktop' && metrics.msbVisible) {
          errors.push(`[${vp.name}] ${route}: mobile sticky bar should be hidden on desktop`);
        }
        if (consoleErrors.length) errors.push(`[${vp.name}] ${route}: console errors: ${consoleErrors.join(' | ')}`);
        if (failedRequests.length) errors.push(`[${vp.name}] ${route}: failed requests: ${failedRequests.join(' | ')}`);

        // Interactive checks on desktop & mobile
        if (vp.name === 'desktop' && route === '/') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: path.join(SHOT_DIR, 'v2-desktop.png'), fullPage: true });
          await page.click('.symptom-tab[data-symptom="power"]');
          const diagTitle = await page.textContent('#diag-title');
          if (!diagTitle || !diagTitle.includes('nháy đèn đỏ')) {
            errors.push('[desktop] /: symptom tab switch failed');
          }
          await page.click('#copy-request-btn');
          const fbHidden = await page.locator('#form-feedback').evaluate((el) => el.classList.contains('hidden'));
          if (fbHidden) errors.push('[desktop] /: booking form feedback did not show');
        }

        if (vp.name === 'tablet' && route === '/') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: path.join(SHOT_DIR, 'v2-tablet.png'), fullPage: true });
        }

        if (vp.name === 'mobile' && route === '/') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: path.join(SHOT_DIR, 'v2-mobile.png'), fullPage: true });
          await page.click('[data-menu-toggle]');
          const navOpen = await page.locator('[data-mobile-nav]').evaluate((el) => el.classList.contains('open'));
          if (!navOpen) errors.push('[mobile] /: mobile drawer toggle failed');
          await page.click('[data-menu-toggle]');
        }

        if (vp.name === 'desktop' && route === '/cac-loi-thuong-gap') {
          await page.click('[data-issue-filter="power"]');
          const visiblePower = await page.locator('[data-issue-cat]:not(.hidden)').count();
          if (visiblePower !== 3) {
            errors.push(`[desktop] /cac-loi-thuong-gap: expected 3 power issues, got ${visiblePower}`);
          }
        }

        page.off('console', onConsole);
        page.off('response', onResponse);
      }

      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (errors.length) {
    console.error('QA VERIFICATION FAILED:');
    for (const err of errors) console.error('  -', err);
    process.exit(1);
  }

  console.log(`QA VERIFICATION PASSED: ${ROUTES.length} routes x ${VIEWPORTS.length} viewports, 0 legacy LadiPage strings, 0 errors.`);
  console.log(`Screenshots saved to ${SHOT_DIR}/v2-{desktop,tablet,mobile}.png`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
