/**
 * 四种宽度的真浏览器截图（Playwright chromium）+ 关键尺寸实测。
 * 用法：npm run evidence:screenshots（会复用 dist，缺失时先构建）
 * 产物：evidence/screenshots/*.png、evidence/browser-metrics.json
 */
import { access, mkdir, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { chromium } from '@playwright/test';
import { build, preview } from 'vite';

const OUT_DIR = 'evidence/screenshots';
const METRICS_FILE = 'evidence/browser-metrics.json';
const SHOTS = [
  { file: 'desktop-1440', width: 1440, height: 900 },
  { file: 'laptop-1024', width: 1024, height: 800 },
  { file: 'tablet-768', width: 768, height: 900 },
  { file: 'mobile-375', width: 375, height: 812, drawer: true }
];

async function ensureBuild() {
  try {
    await access('dist/index.html', constants.R_OK);
    return 'reused';
  } catch {
    await build({ logLevel: 'error' });
    return 'built';
  }
}

function readMetrics(page) {
  return page.evaluate(() => {
    const pick = (selector) => document.querySelector(selector);
    const rect = (selector) => {
      const node = pick(selector);
      return node ? Math.round(node.getBoundingClientRect().width) : 0;
    };
    const header = pick('[data-testid="app-header"]');
    const content = pick('[data-testid="app-content"]');
    return {
      sidebarWidth: rect('[data-testid="app-sidebar"]'),
      headerHeight: header ? Math.round(header.getBoundingClientRect().height) : 0,
      contentPaddingLeft: content ? Math.round(parseFloat(getComputedStyle(content).paddingLeft)) : 0,
      breadcrumbItems: document.querySelectorAll('[data-testid^="breadcrumb-item-"]').length,
      footerVersion: pick('[data-testid="footer-version"]')?.textContent ?? '',
      footerBuildTime: pick('[data-testid="footer-build-time"]')?.textContent ?? '',
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
      requests: (window.__MOCK_REQUESTS__ ?? []).map((entry) => ({ url: entry.url, siteId: entry.siteId }))
    };
  });
}

const buildState = await ensureBuild();
const server = await preview({ preview: { port: 4173, strictPort: true, open: false }, logLevel: 'error' });
const baseUrl = server.resolvedUrls?.local?.[0]?.replace(/\/$/, '');
if (!baseUrl) {
  await server.close();
  throw new Error('预览服务器未返回可用地址');
}

await mkdir(OUT_DIR, { recursive: true });
const browser = await chromium.launch();
const report = { build: buildState, generated_at: new Date().toISOString(), shots: [] };
let failed = false;

try {
  for (const shot of SHOTS) {
    const context = await browser.newContext({
      viewport: { width: shot.width, height: shot.height },
      deviceScaleFactor: 1,
      locale: 'zh-CN'
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(String(error)));
    await page.goto(baseUrl + '/', { waitUntil: 'load' });
    await page.waitForSelector('[data-testid="app-shell"]');
    await page.waitForSelector('[data-testid="footer-version"]');
    if (shot.drawer) {
      await page.click('[data-testid="nav-hamburger"]');
      await page.waitForSelector('.t-drawer', { state: 'visible' });
    }
    await page.waitForTimeout(300);
    const file = OUT_DIR + '/' + shot.file + '.png';
    await page.screenshot({ path: file, fullPage: false });
    const metrics = await readMetrics(page);
    const entry = { ...shot, file, pageErrors, ...metrics };
    report.shots.push(entry);
    const label =
      '[ok] ' +
      shot.file +
      ' ' + shot.width + 'x' + shot.height +
      ' sidebar=' + metrics.sidebarWidth + 'px' +
      ' header=' + metrics.headerHeight + 'px' +
      ' contentPadding=' + metrics.contentPaddingLeft + 'px' +
      ' breadcrumbs=' + metrics.breadcrumbItems +
      (shot.drawer ? ' drawer=open' : '');
    console.log(label);
    if (pageErrors.length > 0) {
      failed = true;
      console.log('[fail] ' + shot.file + ' 页面报错: ' + pageErrors.join(' | '));
    }
    if (metrics.documentWidth > metrics.viewportWidth + 1) {
      console.log('[warn] ' + shot.file + ' 横向溢出: documentWidth=' + metrics.documentWidth);
    }
    await context.close();
  }
} finally {
  await browser.close();
  await server.close();
}

await writeFile(METRICS_FILE, JSON.stringify(report, null, 2) + '\n', 'utf8');
console.log('[ok] 截图 ' + report.shots.length + ' 张，指标写入 ' + METRICS_FILE);
if (failed) process.exitCode = 1;
