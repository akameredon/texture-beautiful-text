import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
assert.ok(scripts.length, 'inline application script exists');
new Script(scripts.at(-1)[1], { filename: 'index.html:inline-script' });

const documentMarkup = html.slice(0, html.indexOf('<script'));
const ids = [...documentMarkup.matchAll(/\\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, new Set(ids).size, 'HTML element IDs are unique');
const idSet = new Set(ids);
for (const [, target] of documentMarkup.matchAll(/\\bfor="([^"]+)"/g)) {
  assert.ok(idSet.has(target), `label target exists: ${target}`);
}

const themeBlock = html.match(/const themes=\\{([\\s\\S]*?)\\};\\s*const styles/);
assert.ok(themeBlock, 'theme catalogue exists');
const themeCount = (themeBlock[1].match(/[a-z][a-z0-9]*:\\{bg:/g) || []).length;
assert.equal(themeCount, 25, 'approved 25-style catalogue is retained');

const recipeBlock = html.match(/const recipeLibrary=\\[([\\s\\S]*?)\\];/);
assert.ok(recipeBlock, 'recipe catalogue exists');
const recipeCount = (recipeBlock[1].match(/^\\["(?:Quotes|Poetry|Announcements|Birthday|Business)",/gm) || []).length;
assert.equal(recipeCount, 30, 'all 30 recipe definitions are retained');

for (const [name, width, height] of [['story',1080,1920],['portrait',1080,1350],['square',1080,1080],['landscape',1920,1080]]) {
  assert.match(html, new RegExp(name + ':\\{w:' + width + ',h:' + height));
}
for (const feature of ['compositionMode','single-word','initials','highlightWords','highlightColor','highlightTextColor','backgroundPattern','backgroundImage','clearBackgroundImage']) {
  assert.ok(html.includes(feature), `composition capability exists: ${feature}`);
}
assert.ok(html.includes('function compositionText('), 'composition modes share a normalized text transform');
assert.ok(html.includes('function isHighlightedWord('), 'word highlighting uses a shared matcher');
assert.ok(html.includes('highlightRects'), 'SVG renderer includes word highlight geometry');
assert.ok(html.includes('imageLayer'), 'SVG renderer includes local image backgrounds');
assert.ok(html.includes('backgroundImageData'), 'local image data is session-scoped in memory');
assert.ok(html.includes('file.size>5242880'), 'local image uploads are limited to 5 MB');
assert.ok(html.includes("'image/png','image/jpeg','image/webp'"), 'local image MIME types are allow-listed');

const csp = vercel.headers?.flatMap((entry) => entry.headers || []).find((header) => header.key === 'Content-Security-Policy')?.value || '';
assert.ok(csp.includes("img-src 'self' data: blob:"), 'CSP permits local data/blob image rendering');
for (const key of ['Strict-Transport-Security','X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Permissions-Policy']) {
  assert.ok(vercel.headers.some((entry) => entry.headers?.some((header) => header.key === key)), `security header configured: ${key}`);
}

console.log(JSON.stringify({
  result: 'PASS',
  checks: 25,
  inlineScriptSyntax: 'PASS',
  uniqueHtmlIds: ids.length,
  retainedStyles: themeCount,
  retainedRecipes: recipeCount,
  canvasFormats: 4,
  compositionFeatures: ['hero word','initials','word highlights','pattern backgrounds','local image backgrounds'],
  note: 'Static source-contract checks only; not browser, screenshot, accessibility or physical-device acceptance.'
}, null, 2));
