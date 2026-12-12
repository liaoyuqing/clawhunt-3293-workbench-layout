/**
 * 真浏览器（Playwright chromium）逐条验收 AC1–AC4。
 * 用法：npm run evidence:states（需要 dist，缺失时先 npm run build）
 */
import { access } from 'node:fs/promises';
import { constants } from 'node:fs';
import { chromium } from '@playwright/test';
import { build, preview } from 'vite';

let failures = 0;
function check(name, ok, detail = '') {
  const line = (ok ? '[PASS] ' : '[FAIL] ') + name + (detail ? ' · ' + detail : '');
  console.log(line);
  if (!ok) failures += 1;
}

async function ensureBuild() {
  try {
    await access('dist/index.html', constants.R_OK);
  } catch {
    await build({ logLevel: 'error' });
  }
}

async function sidebarWidth(page) {
  return page.evaluate(() => {
    const node = document.querySelector('[data-testid="app-sidebar"]');
    return node ? Math.round(node.getBoundingClientRect().width) : 0;
  });
}

async function summaryRequests(page) {
  return page.evaluate(() =>
    (window.__MOCK_REQUESTS__ ?? []).filter((entry) => entry.url.indexOf('/api/v1/workbench/summary') === 0)
  );
}

await ensureBuild();
const server = await preview({ preview: { port: 4174, strictPort: true, open: false }, logLevel: 'error' });
const baseUrl = server.resolvedUrls?.local?.[0]?.replace(/\/$/, '');
if (!baseUrl) {
  await server.close();
  throw new Error('预览服务器未返回可用地址');
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
const page = await context.newPage();

try {
  // AC1：折叠后刷新仍折叠
  await page.goto(baseUrl + '/', { waitUntil: 'load' });
  await page.waitForSelector('[data-testid="app-sidebar"]');
  check('AC1 初始展开宽度 232px', (await sidebarWidth(page)) === 232, 'sidebar=' + (await sidebarWidth(page)) + 'px');
  await page.click('[data-testid="sidebar-toggle"]');
  await page.waitForFunction(
    () => document.querySelector('[data-testid="app-sidebar"]')?.getAttribute('data-collapsed') === 'true'
  );
  // 宽度有 180ms 过渡动画，等动画结束后再量像素
  await page.waitForFunction(() => {
    const node = document.querySelector('[data-testid="app-sidebar"]');
    return node ? Math.round(node.getBoundingClientRect().width) === 64 : false;
  });
  check('AC1 折叠后宽度 64px', (await sidebarWidth(page)) === 64, 'sidebar=' + (await sidebarWidth(page)) + 'px');
  const storedAfterCollapse = await page.evaluate(() => window.localStorage.getItem('member-space.sidebar-collapsed'));
  check('AC1 折叠状态写入 localStorage', storedAfterCollapse === '1', 'value=' + storedAfterCollapse);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('[data-testid="app-sidebar"]');
  const widthAfterReload = await sidebarWidth(page);
  check('AC1 刷新后仍为折叠 64px', widthAfterReload === 64, 'sidebar=' + widthAfterReload + 'px');

  // AC2：三级面包屑，每级可点击返回
  await page.goto(baseUrl + '/resources/suppliers/SUP-2048', { waitUntil: 'load' });
  await page.waitForSelector('[data-testid="breadcrumb"]');
  const crumbTexts = await page.$$eval('[data-testid^="breadcrumb-item-"]', (nodes) =>
    nodes.map((node) => node.textContent ?? '')
  );
  check('AC2 面包屑为 3 级', crumbTexts.length === 3, 'items=' + JSON.stringify(crumbTexts));
  check(
    'AC2 三级文案正确',
    crumbTexts.join('|') === '资源对接|供应商库|供应商详情',
    crumbTexts.join('|')
  );
  await page.click('[data-testid="breadcrumb-item-0"]');
  await page.waitForURL((url) => url.pathname === '/resources');
  check('AC2 第 1 级点击返回资源对接', new URL(page.url()).pathname === '/resources');
  await page.goto(baseUrl + '/resources/suppliers/SUP-2048', { waitUntil: 'load' });
  await page.click('[data-testid="breadcrumb-item-1"]');
  await page.waitForURL((url) => url.pathname === '/resources/suppliers');
  check('AC2 第 2 级点击返回供应商库', new URL(page.url()).pathname === '/resources/suppliers');
  await page.waitForSelector('[data-testid="suppliers-table"]');
  check('AC2 供应商列表渲染', (await page.$$('[data-testid="suppliers-table"] tbody tr')).length === 6, 'rows=6');
  await page.goto(baseUrl + '/resources/suppliers/SUP-2048', { waitUntil: 'load' });
  await page.click('[data-testid="breadcrumb-item-2"]');
  await page.waitForTimeout(200);
  check('AC2 第 3 级点击停留在当前页', new URL(page.url()).pathname === '/resources/suppliers/SUP-2048');

  // AC3：切换空间后下一个请求带新的 X-Site-Id
  await page.goto(baseUrl + '/', { waitUntil: 'load' });
  await page.waitForSelector('[data-testid="data-source-card"]');
  await page.waitForFunction(() => (window.__MOCK_REQUESTS__ ?? []).length > 0);
  const before = await summaryRequests(page);
  check('AC3 初次请求 X-Site-Id=site-0001', before.length > 0 && before[0].siteId === 'site-0001', JSON.stringify(before.map((r) => r.siteId)));
  await page.click('[data-testid="site-switcher"]');
  await page.click('[data-testid="site-option-site-0002"]');
  await page.waitForFunction(() => {
    const calls = (window.__MOCK_REQUESTS__ ?? []).filter((entry) => entry.url.indexOf('/api/v1/workbench/summary') === 0);
    return calls.length > 1 && calls[calls.length - 1].siteId === 'site-0002';
  });
  const after = await summaryRequests(page);
  check('AC3 切换后请求 X-Site-Id=site-0002', after[after.length - 1].siteId === 'site-0002', 'calls=' + JSON.stringify(after.map((r) => r.siteId)));
  const storedSite = await page.evaluate(() => window.localStorage.getItem('member-space.site-id'));
  check('AC3 空间写入 localStorage', storedSite === 'site-0002', 'value=' + storedSite);
  const siteName = await page.textContent('[data-testid="current-site-name"]');
  check('AC3 顶栏空间名切换为前滩会员空间', siteName === '前滩会员空间', 'name=' + siteName);
  const statText = (await page.textContent('[data-testid="stat-grid"]')) ?? '';
  check('AC3 页面数据按新空间刷新（会员企业 85）', statText.indexOf('85') >= 0, 'stat-grid 含 85');
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('[data-testid="current-site-name"]');
  check('AC3 刷新后仍使用新空间', (await page.textContent('[data-testid="current-site-name"]')) === '前滩会员空间');

  // AC4：四种宽度，375 抽屉（先恢复展开偏好，避免沿用 AC1 的折叠状态）
  await page.evaluate(() => window.localStorage.setItem('member-space.sidebar-collapsed', '0'));
  const widths = [1440, 1024, 768];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl + '/', { waitUntil: 'load' });
    await page.waitForSelector('[data-testid="app-sidebar"]');
    const sidebar = await sidebarWidth(page);
    const expected = width < 1024 ? 64 : 232;
    check('AC4 ' + width + 'px 侧栏宽度 ' + expected + 'px', sidebar === expected, 'sidebar=' + sidebar + 'px');
    check('AC4 ' + width + 'px 无汉堡', (await page.$$('[data-testid="nav-hamburger"]')).length === 0);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(baseUrl + '/', { waitUntil: 'load' });
  await page.waitForSelector('[data-testid="app-shell"]');
  check('AC4 375px 无固定侧栏', (await page.$$('[data-testid="app-sidebar"]')).length === 0);
  await page.click('[data-testid="nav-hamburger"]');
  await page.waitForSelector('.t-drawer', { state: 'visible' });
  check('AC4 375px 汉堡打开抽屉', (await page.$$('.t-drawer--open, .t-drawer')).length > 0);
  await page.waitForSelector('[data-testid="app-sidebar"]', { state: 'visible' });
  check('AC4 抽屉内渲染导航', (await page.$$('[data-testid="app-sidebar"]')).length === 1);
} catch (error) {
  failures += 1;
  console.log('[FAIL] 运行异常: ' + (error instanceof Error ? error.message : String(error)));
} finally {
  await context.close();
  await browser.close();
  await server.close();
}

console.log('RESULT=' + (failures === 0 ? 'pass' : 'fail') + ' failures=' + failures);
if (failures > 0) process.exitCode = 1;
