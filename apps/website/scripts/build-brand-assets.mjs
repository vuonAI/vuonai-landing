import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const websiteRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const staticRoot = join(websiteRoot, 'static');
const require = createRequire(join(websiteRoot, '../../package.json'));
const { chromium } = require('@playwright/test');

const ICON_SIZES = [32, 192, 512];
const SHARE_IMAGE = { width: 1200, height: 630 };
const fontUrl = (file) => `data:font/woff2;base64,${readFileSync(join(staticRoot, 'fonts', file)).toString('base64')}`;
const faviconSvg = readFileSync(join(staticRoot, 'favicon.svg'), 'utf8');
const markSvg = readFileSync(join(staticRoot, 'vuonai/logo-mark.svg'), 'utf8');
const markDataUrl = `data:image/svg+xml;base64,${Buffer.from(markSvg).toString('base64')}`;

/** Wraps one PNG in an ICO container, which browsers accept for /favicon.ico. */
function pngToIco(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);

  return Buffer.concat([header, png]);
}

const dashboardDataUrl = `data:image/png;base64,${readFileSync(join(websiteRoot, 'scripts/assets/og-dashboard.png')).toString('base64')}`;
const VIETNAMESE_RANGE =
  'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';

const shareImageHtml = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Geist;font-weight:100 900;src:url('${fontUrl('Geist-Variable-latin.woff2')}') format('woff2')}
@font-face{font-family:Geist;font-weight:100 900;src:url('${fontUrl('Geist-Variable-latin-ext.woff2')}') format('woff2');unicode-range:U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF}
@font-face{font-family:Geist;font-weight:100 900;src:url('${fontUrl('Geist-Variable-vietnamese.woff2')}') format('woff2');unicode-range:${VIETNAMESE_RANGE}}
@font-face{font-family:'Geist Mono';font-weight:100 900;src:url('${fontUrl('GeistMono-latin.woff2')}') format('woff2')}
@font-face{font-family:'Geist Mono';font-weight:100 900;src:url('${fontUrl('GeistMono-vietnamese.woff2')}') format('woff2');unicode-range:${VIETNAMESE_RANGE}}
*{box-sizing:border-box}
body{margin:0;width:${SHARE_IMAGE.width}px;height:${SHARE_IMAGE.height}px;overflow:hidden;font-family:Geist,sans-serif;color:#f5f2ea;text-align:center;
background:radial-gradient(1000px 520px at 50% 34%,rgba(134,199,156,.2),transparent 70%),#1f3d2b}
.rows{font:500 12px 'Geist Mono',monospace;letter-spacing:.08em;color:rgba(245,242,234,.42)}
.rows div{display:flex;justify-content:space-between;padding:10px 28px;border-bottom:1px solid rgba(245,242,234,.1)}
.rows s{color:rgba(245,242,234,.34)}
.brand{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:26px;font-size:30px;font-weight:600;letter-spacing:-.03em}
.brand img{height:42px}
h1{margin:18px 0 0;font-size:74px;line-height:1.02;font-weight:600;letter-spacing:-.045em}
p{margin:16px 0 0;font-size:24px;color:rgba(245,242,234,.86)}
.tag{margin-top:14px;font:500 14px 'Geist Mono',monospace;letter-spacing:.2em;color:rgba(245,242,234,.7)}
.cta{display:inline-block;margin-top:20px;padding:13px 26px;border-radius:999px;background:#f5f2ea;color:#1f6b3f;font-size:20px;font-weight:600}
.shot{position:absolute;left:96px;right:96px;top:412px;border-radius:16px 16px 0 0;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.shot img{display:block;width:100%}
</style>
<div class="rows"><div><span>TUẦN 1</span><s>Tự học một mình, kẹt ở prompt</s><span>CÓ MENTOR</span></div><div><span>TUẦN 2</span><s>Xem mãi hướng dẫn, chưa làm được</s><span>CÓ SẢN PHẨM</span></div></div>
<div class="brand"><img src="${markDataUrl}" alt=""><span>VuonAI</span></div>
<h1>Nơi gieo hạt kỹ năng AI.</h1>
<p>Học đến đâu, làm được đến đó.</p>
<div class="tag">HAI HƯỚNG HỌC · BỐN LEVEL · MỖI LEVEL MỘT SẢN PHẨM</div>
<span class="cta">Xem khóa học →</span>
<div class="shot"><img src="${dashboardDataUrl}" alt=""></div>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage();

for (const size of ICON_SIZES) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${faviconSvg}`
  );
  const png = await page.screenshot({ omitBackground: true });
  writeFileSync(join(staticRoot, `logo-${size}.png`), png);
  if (size === ICON_SIZES[0]) writeFileSync(join(staticRoot, 'favicon.ico'), pngToIco(png, size));
}

await page.setViewportSize(SHARE_IMAGE);
await page.setContent(shareImageHtml);
await page.evaluate(() => document.fonts.ready);
writeFileSync(join(staticRoot, 'og-image.jpg'), await page.screenshot({ type: 'jpeg', quality: 88 }));

await browser.close();
console.log('Wrote favicon.ico, logo PNGs and og-image.jpg');
