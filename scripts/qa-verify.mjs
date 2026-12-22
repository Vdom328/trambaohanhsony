import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('D:/02_DuAnCode/kienora-studio/node_modules/playwright');

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SHOT_DIR = 'D:/tmp/pixel-qa';
fs.mkdirSync(SHOT_DIR, { recursive: true });

const ROUTES = [
  '/index.html',
  '/cac-loi-thuong-gap.html',
  '/quy-trinh-bao-hanh.html',
  '/blog.html',
  '/ve-chung-toi.html',
  '/lien-he.html',
  '/blog/tivi-sony-nhay-den-do-6-nhip.html',
  '/blog/bang-ma-loi-nhay-den-do-tivi-sony.html',
  '/blog/tivi-co-tieng-nhung-mat-hinh.html',
  '/blog/man-hinh-tivi-bi-soc-ngang-soc-doc.html',
  '/blog/tivi-sony-treo-logo-khong-vao-duoc-youtube-wifi.html',
  '/blog/tivi-khong-len-nguon-mua-nom-am-ha-noi.html',
  '/blog/co-nen-thay-man-hinh-tivi-bi-vo-khong.html',
  '/blog/kinh-nghiem-goi-tho-sua-tivi-tai-nha-ha-noi.html'
];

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

function scanFilesAndInternalLinks() {
  const htmlFiles = ROUTES.map((r) => r.replace(/^\//, ''));
  const allScanFiles = [
    ...htmlFiles,
    'assets/css/main.css',
    'assets/js/config.js',
    'assets/js/main.js',
    'llms.txt',
    'robots.txt',
    'sitemap.xml'
  ];

  const badPattern = /ladipage|ladicdn|ladi-/i;
  const issues = [];

  for (const rel of allScanFiles) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) {
      issues.push(`Missing file: ${rel}`);
      continue;
    }
    const text = fs.readFileSync(full, 'utf8');
    const match = text.match(badPattern);
    if (match) issues.push(`${rel}: legacy string "${match[0]}"`);

    if (rel.endsWith('.html')) {
      const dir = path.dirname(full);
      const hrefs = Array.from(text.matchAll(/href="([^"]+)"/g)).map((m) => m[1]);
      for (const href of hrefs) {
        if (
          href.startsWith('http://') ||
          href.startsWith('https://') ||
          href.startsWith('tel:') ||
          href.startsWith('mailto:') ||
          href.startsWith('#')
        ) {
          continue;
        }
        const cleanTarget = href.split('#')[0].split('?')[0];
        if (!cleanTarget) continue;
        const resolved = path.resolve(dir, cleanTarget);
        if (!fs.existsSync(resolved)) {
          issues.push(`${rel}: broken relative href "${href}" -> ${resolved}`);
        }
      }
    }
  }
  return issues;
}

async function main() {
  const errors = scanFilesAndInternalLinks();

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
          const navLinks = document.querySelectorAll('.site-nav a').length;
          const quickNavLinks = document.querySelectorAll('.quick-nav-inner a').length;
          const quickNavVisible = getComputedStyle(document.querySelector('.quick-nav-strip')).display !== 'none';
          const dockExists = !!document.querySelector('.contact-dock');
          const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
          let ldValid = ldScripts.length > 0;
          for (const s of ldScripts) {
            try {
              JSON.parse(s.textContent || '');
            } catch {
              ldValid = false;
            }
          }

          return {
            overflowX,
            h1Count: h1s.length,
            hasHeader: !!document.querySelector('header'),
            hasMain: !!document.querySelector('main'),
            hasFooter: !!document.querySelector('footer'),
            navLinks,
            quickNavLinks,
            quickNavVisible,
            dockExists,
            brokenImgs,
            missingAlt,
            canonical,
            ldValid
          };
        });

        if (metrics.overflowX > 1) errors.push(`[${vp.name}] ${route}: horizontal overflow ${metrics.overflowX}px`);
        if (metrics.h1Count !== 1) errors.push(`[${vp.name}] ${route}: expected 1 h1, got ${metrics.h1Count}`);
        if (!metrics.hasHeader || !metrics.hasMain || !metrics.hasFooter) {
          errors.push(`[${vp.name}] ${route}: missing semantic landmark`);
        }
        if (metrics.navLinks !== 6 || metrics.quickNavLinks !== 6) {
          errors.push(`[${vp.name}] ${route}: expected 6 header & quick-nav links, got ${metrics.navLinks}/${metrics.quickNavLinks}`);
        }
        if (vp.name === 'mobile' && !metrics.quickNavVisible) {
          errors.push(`[${vp.name}] ${route}: quick-nav-strip must be visible on mobile`);
        }
        if (!metrics.dockExists) {
          errors.push(`[${vp.name}] ${route}: contact-dock not mounted`);
        }
        if (metrics.brokenImgs.length) errors.push(`[${vp.name}] ${route}: broken imgs ${metrics.brokenImgs.join(', ')}`);
        if (metrics.missingAlt.length) errors.push(`[${vp.name}] ${route}: missing alt ${metrics.missingAlt.join(', ')}`);
        if (!metrics.canonical.startsWith('https://trambaohanhsony.com/')) {
          errors.push(`[${vp.name}] ${route}: invalid canonical "${metrics.canonical}"`);
        }
        if (!metrics.ldValid) errors.push(`[${vp.name}] ${route}: missing or invalid JSON-LD`);
        if (consoleErrors.length) errors.push(`[${vp.name}] ${route}: console errors: ${consoleErrors.join(' | ')}`);
        if (failedRequests.length) errors.push(`[${vp.name}] ${route}: failed requests: ${failedRequests.join(' | ')}`);

        // Interactive & Visual Capture checks
        if (vp.name === 'desktop' && route === '/index.html') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: path.join(SHOT_DIR, 'v3-desktop.png'), fullPage: true });

          // Verify dock hidden at top, visible when scrolled, and minimizable
          const visibleAtTop = await page.locator('.contact-dock').evaluate((el) => el.classList.contains('is-visible'));
          if (visibleAtTop) errors.push('[desktop] /index.html: contact-dock should be hidden at scrollY=0');
          await page.evaluate(() => window.scrollTo(0, 500));
          await page.waitForTimeout(150);
          const visibleScrolled = await page.locator('.contact-dock').evaluate((el) => el.classList.contains('is-visible'));
          if (!visibleScrolled) errors.push('[desktop] /index.html: contact-dock should show after scrolling');
          await page.click('.dock-toggle');
          const isMin = await page.locator('.contact-dock').evaluate((el) => el.classList.contains('is-minimized'));
          if (!isMin) errors.push('[desktop] /index.html: contact-dock minimize toggle failed');

          await page.click('.symptom-tab[data-symptom="power"]');
          const diagTitle = await page.textContent('#diag-title');
          if (!diagTitle || !diagTitle.includes('nháy đèn đỏ')) {
            errors.push('[desktop] /index.html: symptom tab switch failed');
          }
        }

        if (vp.name === 'desktop' && route === '/blog.html') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: path.join(SHOT_DIR, 'v3-blog.png'), fullPage: true });
          await page.click('[data-blog-filter="sony-blink"]');
          const count = await page.locator('[data-blog-cat]:not(.hidden)').count();
          if (count !== 3) errors.push(`[desktop] /blog.html: expected 3 sony-blink posts, got ${count}`);
        }

        if (vp.name === 'desktop' && route === '/blog/tivi-sony-nhay-den-do-6-nhip.html') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: path.join(SHOT_DIR, 'v3-article.png'), fullPage: true });
        }

        if (vp.name === 'mobile' && route === '/index.html') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: path.join(SHOT_DIR, 'v3-mobile.png'), fullPage: true });
          await page.click('[data-menu-toggle]');
          const navOpen = await page.locator('[data-mobile-nav]').evaluate((el) => el.classList.contains('open'));
          if (!navOpen) errors.push('[mobile] /index.html: mobile drawer toggle failed');
          await page.click('[data-menu-toggle]');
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

  console.log(`QA VERIFICATION PASSED: ${ROUTES.length} pages x ${VIEWPORTS.length} viewports (42 page renders), 0 broken links, 0 legacy strings, 0 errors.`);
  console.log(`Screenshots saved to ${SHOT_DIR}/v3-{desktop,mobile,blog,article}.png`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
