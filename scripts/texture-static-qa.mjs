import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
assert.ok(scriptStart >= 0 && scriptEnd > scriptStart, 'inline application script exists');
new Script(html.slice(scriptStart + 8, scriptEnd), { filename: 'index.html:inline-script' });
new Script(readFileSync('scripts/texture-browser-qa.cjs', 'utf8'), { filename: 'scripts/texture-browser-qa.cjs' });
new Script(readFileSync('scripts/texture-webkit-export-qa.cjs', 'utf8'), { filename: 'scripts/texture-webkit-export-qa.cjs' });

const documentMarkup = html.slice(0, scriptStart);
const ids = [...documentMarkup.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, new Set(ids).size, 'HTML element IDs are unique');
const idSet = new Set(ids);
for (const [, target] of documentMarkup.matchAll(/for="([^"]+)"/g)) {
  assert.ok(idSet.has(target), 'label target exists: ' + target);
}

const themeStart = html.indexOf('const themes={');
const themeEnd = html.indexOf('};', themeStart);
assert.ok(themeStart >= 0 && themeEnd > themeStart, 'theme catalogue exists');
const themeCount = (html.slice(themeStart, themeEnd).split(':{bg:').length - 1);
assert.equal(themeCount, 25, 'approved 25-style catalogue is retained');

const recipeStart = html.indexOf('const recipeLibrary=[');
const recipeEnd = html.indexOf('];', recipeStart);
assert.ok(recipeStart >= 0 && recipeEnd > recipeStart, 'recipe catalogue exists');
const recipeCount = html.slice(recipeStart, recipeEnd).split('\n').filter((line) => line.trim().startsWith('["')).length;
assert.equal(recipeCount, 30, 'all 30 recipe definitions are retained');

for (const token of ['story:{w:1080,h:1920','portrait:{w:1080,h:1350','square:{w:1080,h:1080','landscape:{w:1920,h:1080']) {
  assert.ok(html.includes(token), 'canvas format retained: ' + token);
}
for (const feature of ['compositionMode','single-word','initials','highlightWords','highlightColor','highlightTextColor','backgroundPattern','backgroundImage','clearBackgroundImage']) {
  assert.ok(html.includes(feature), 'composition capability exists: ' + feature);
}
for (const feature of ['fontMix','secondaryFont','function fontForWord(','function measureMixed(','function wrapTextMixed(','lines.wordStarts[index]||0','node.style.fontFamily=']) {
  assert.ok(html.includes(feature), 'mixed-font composition capability exists: ' + feature);
}
assert.ok(html.includes("'fontMix','secondaryFont'"), 'font pairing controls repaint the composition');
for (const contract of ['function compositionText(','function isHighlightedWord(','style.backgroundColor','ornamentSvg','backgroundImageData','file.size>5242880',"'image/png','image/jpeg','image/webp'"]) {
  assert.ok(html.includes(contract), 'render/export contract exists: ' + contract);
}
assert.ok(html.includes('probe.naturalWidth*probe.naturalHeight>25000000'), 'local image pixel-count limit is enforced');
assert.ok(html.includes('hasHighlights?contrastRatio'), 'highlight text contrast is included in the warning');
assert.ok(html.includes('async function canvasForExport(s)'), 'PNG export uses a native Canvas 2D renderer');
assert.ok(html.includes('async function blobFromCanvas(canvas)'), 'PNG export has a canvas-to-blob and data URL fallback');
assert.ok(html.includes('return blobFromCanvas(await canvasForExport(s))'), 'image clipboard uses the same renderer');
assert.ok(!html.includes('<foreignObject'), 'PNG export does not depend on SVG foreignObject rendering');
assert.ok(html.includes('navigator.canShare({files:[file]})'), 'iOS supports the native Save Image / Files share sheet');

const csp = vercel.headers?.flatMap((entry) => entry.headers || []).find((header) => header.key === 'Content-Security-Policy')?.value || '';
assert.ok(csp.includes("img-src 'self' data: blob:"), 'CSP permits local data/blob image rendering');
for (const key of ['Strict-Transport-Security','X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Permissions-Policy']) {
  assert.ok(vercel.headers.some((entry) => entry.headers?.some((header) => header.key === key)), 'security header configured: ' + key);
}

console.log(JSON.stringify({
  result: 'PASS',
  inlineScriptSyntax: 'PASS',
  uniqueHtmlIds: ids.length,
  retainedStyles: themeCount,
  retainedRecipes: recipeCount,
  canvasFormats: 4,
  compositionFeatures: ['hero word','initials','word highlights','pattern backgrounds','local image backgrounds'],
  note: 'Static source-contract checks only; not browser, screenshot, accessibility or physical-device acceptance.'
}, null, 2));
