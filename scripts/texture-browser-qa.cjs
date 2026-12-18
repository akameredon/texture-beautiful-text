'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const browserName = process.env.BROWSER || 'chromium';
const browserType = require('playwright')[browserName];
if (!browserType) throw new Error('Unsupported browser: ' + browserName);
const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
let failures = [], checks = 0;
const check = (condition, label) => { checks++; try { assert.ok(condition, label); } catch (error) { failures.push(label + ': ' + error.message); } };
const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); res.end(html); });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
(async () => {
 await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
 const port = server.address().port, browser = await browserType.launch({headless:true});
 const context = await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
 await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:'http://127.0.0.1:'+port}).catch(()=>{});
 const page = await context.newPage(), pageErrors=[];
 page.setDefaultTimeout(15000); page.setDefaultNavigationTimeout(20000);
 page.on('pageerror',error=>pageErrors.push(error.message));
 try {
  await page.goto('http://127.0.0.1:'+port,{waitUntil:'networkidle'}); await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,8000))]));
  check(await page.title()==='TEXTURE — Words, with feeling','app loads with expected title');
  check(await page.locator('#copy').count()===1,'writing editor is present');
  check(await page.locator('.style').count()===25,'25 style controls are present');
  await page.locator('#toggleAllStyles').click();
  const styles=await page.locator('.style').evaluateAll(nodes=>nodes.map(node=>node.dataset.style));
  for(const style of styles){await page.locator('[data-style="'+style+'"]').click();check((await page.locator('#rendered').innerText())!=='','style '+style+' renders text');}
  await page.locator('.browse-recipes summary').click();
  const recipeCards=page.locator('#recipeGrid .recipe-card');
  check(await recipeCards.count()===30,'all 30 recipes are browseable');
  const original='TEXTURE keeps every word intact.'; await page.locator('#copy').fill(original);
  for(let i=0;i<await recipeCards.count();i++){await recipeCards.nth(i).click();check(await page.locator('#copy').inputValue()===original,'recipe '+(i+1)+' preserves original writing');}
  await page.locator('details.advanced-section').nth(1).locator('summary').click();
  await page.locator('details.advanced-section').nth(2).locator('summary').click();
  await page.locator('#compositionMode').selectOption('single-word');
  check((await page.locator('#rendered').innerText()).trim()==='TEXTURE','hero-word composition renders first word');
  await page.locator('#compositionMode').selectOption('initials');
  check((await page.locator('#rendered').innerText()).includes('T'),'initials composition renders initials');
  await page.locator('#compositionMode').selectOption('standard');
  await page.locator('#font').selectOption('DM Sans'); await page.locator('#secondaryFont').selectOption('Playfair Display'); await page.locator('#fontMix').selectOption('alternate');
  await page.locator('#copy').fill('First Second Third Fourth Fifth'); await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,5000))]));
  const fontRuns=await page.locator('#rendered .glyph').evaluateAll(nodes=>nodes.filter(n=>n.textContent.trim()).slice(0,12).map(n=>getComputedStyle(n).fontFamily));
  check(fontRuns.length>=6,'mixed-font glyph runs render');
  check(fontRuns[0].includes('DM Sans')&&fontRuns[6].includes('Playfair Display'),'alternating word fonts are applied to rendered glyphs');
  await page.locator('#fontMix').selectOption('lead');
  const leadFonts=await page.locator('#rendered .glyph').evaluateAll(nodes=>nodes.filter(n=>n.textContent.trim()).slice(0,12).map(n=>getComputedStyle(n).fontFamily));
  check(leadFonts[0].includes('DM Sans')&&leadFonts[6].includes('Playfair Display'),'lead/body pairing applies secondary font after first word');
  await page.locator('#fontMix').selectOption('none');
  await page.locator('#copy').fill('A long editorial composition with several words that should wrap across multiple measured lines while preserving distinct font metrics and a final line.');
  await page.locator('#fontMix').selectOption('alternate');
  check(await page.locator('#rendered .line').count()>1,'long mixed-font composition wraps across measured lines');
  const box=await page.locator('#art').boundingBox(),textBox=await page.locator('#rendered').boundingBox();
  check(!!box&&!!textBox&&textBox.x>=box.x&&textBox.y>=box.y&&textBox.x+textBox.width<=box.x+box.width+1&&textBox.y+textBox.height<=box.y+box.height+1,'mixed-font preview remains inside artwork bounds');
  await page.locator('#copy').fill('Love makes a home. Dream big, love boldly.');
  await page.locator('#highlightWords').fill('love, dream'); await page.locator('#highlightColor').fill('#ffe08a'); await page.locator('#highlightTextColor').fill('#30220a');
  check(await page.locator('#rendered .word-highlight').count()>=8,'highlight words include repeated occurrences');
  await page.locator('#backgroundPattern').selectOption('grid');
  check((await page.locator('#art').evaluate(el=>el.style.backgroundImage)).includes('linear-gradient'),'grid pattern applies');
  await page.locator('#backgroundPattern').selectOption('dots');
  check((await page.locator('#art').evaluate(el=>el.style.backgroundImage)).includes('radial-gradient'),'dot pattern applies');
  await page.locator('#backgroundPattern').selectOption('diagonal');
  check((await page.locator('#art').evaluate(el=>el.style.backgroundImage)).includes('repeating-linear-gradient'),'diagonal pattern applies');
  await page.locator('#backgroundPattern').selectOption('none');
  const tinyPng=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jL7sAAAAASUVORK5CYII=','base64');
  await page.locator('#backgroundImage').setInputFiles({name:'pixel.png',mimeType:'image/png',buffer:tinyPng});
  await page.waitForFunction(()=>document.querySelector('#art').style.backgroundImage.includes('data:image/png'));
  check(true,'valid local PNG background decodes and renders');
  await page.locator('#clearBackgroundImage').click();
  check(!(await page.locator('#art').evaluate(el=>el.style.backgroundImage)).includes('data:image/png'),'local image can be cleared');
  await page.locator('#backgroundImage').setInputFiles({name:'not-image.txt',mimeType:'text/plain',buffer:Buffer.from('not image')});
  check((await page.locator('#toast').innerText()).includes('Choose a PNG'),'invalid MIME is rejected');
  await page.locator('#backgroundImage').setInputFiles({name:'oversize.png',mimeType:'image/png',buffer:Buffer.alloc(5*1024*1024+1)});
  check((await page.locator('#toast').innerText()).includes('under 5 MB'),'oversize image is rejected');
  await page.locator('#backgroundImage').setInputFiles({name:'broken.png',mimeType:'image/png',buffer:Buffer.from('not png')});
  await page.waitForTimeout(150);
  check((await page.locator('#toast').innerText()).includes('could not be decoded'),'malformed image decode failure is surfaced');
  await page.locator('#fontMix').selectOption('alternate'); await page.locator('#font').selectOption('DM Sans'); await page.locator('#secondaryFont').selectOption('Playfair Display');
  const formats=[['story',1080,1920],['portrait',1080,1350],['square',1080,1080],['landscape',1920,1080]];
  for(const [format,width,height] of formats){
   await page.locator('#canvasOptions button[data-format="' + format + '"]').click();
   const exported=await Promise.race([page.evaluate(async()=>{
    const original=HTMLAnchorElement.prototype.click;let href=null;
    HTMLAnchorElement.prototype.click=function(){href=this.href};
    try{
     await download();
     if(!href)throw new Error('PNG export did not trigger the download link');
     const response=await fetch(href);if(!response.ok)throw new Error('PNG object URL fetch failed: '+response.status);
     const blob=await response.blob(),bytes=new Uint8Array(await blob.arrayBuffer());
     const objectUrl=URL.createObjectURL(blob),img=new Image();
     try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('Generated PNG failed browser decode'));img.src=objectUrl});
      return {type:blob.type,size:blob.size,signature:Array.from(bytes.slice(0,8)),headerWidth:new DataView(bytes.buffer).getUint32(16),headerHeight:new DataView(bytes.buffer).getUint32(20),decodedWidth:img.naturalWidth,decodedHeight:img.naturalHeight};
     }finally{URL.revokeObjectURL(objectUrl)}
    }finally{HTMLAnchorElement.prototype.click=original}
   }),wait(20000).then(async()=>{const status=await page.locator('#status').innerText().catch(()=> 'status unavailable');throw new Error(browserName+' '+format+' export timed out: '+status)})]);
   check(exported.type==='image/png'&&exported.size>100,format+' export creates a non-empty PNG blob');
   check(JSON.stringify(exported.signature)===JSON.stringify([137,80,78,71,13,10,26,10]),format+' export has PNG signature');
   check(exported.headerWidth===width&&exported.headerHeight===height,format+' PNG has exact dimensions');
   check(exported.decodedWidth===width&&exported.decodedHeight===height,format+' PNG decodes at exact dimensions');
  }
  if(browserName==='chromium'){
   await page.locator('#canvasOptions [data-format="square"]').click(); await page.locator('#copyStyle').click();
   await page.waitForFunction(() => document.querySelector('#status').textContent.includes('Copied HTML formatting'));
   const clipboard=await page.evaluate(async()=>{try{const items=await navigator.clipboard.read();let htmlText='',plainText='',types=[];for(const item of items){types.push(...item.types);if(item.types.includes('text/html'))htmlText=await(await item.getType('text/html')).text();if(item.types.includes('text/plain'))plainText=await(await item.getType('text/plain')).text();}return {htmlText,plainText,types};}catch(error){return {htmlText:'',plainText:'',types:[],error:error.name+': '+error.message};}});
   check(clipboard.htmlText.includes('font-family')&&clipboard.htmlText.includes('Playfair Display'),'rich clipboard contains mixed font styling');
   check(clipboard.plainText.includes('Love makes a home'),'rich clipboard includes plain-text fallback: '+JSON.stringify({types:clipboard.types,plain:clipboard.plainText,error:clipboard.error,source:await page.locator('#copy').inputValue()}));
   await page.locator('#copyPlain').click();
   await page.waitForFunction(() => document.querySelector('#toast').textContent.includes('Plain text copied'));
   const plainResult=await page.evaluate(async()=>{try{return {text:await navigator.clipboard.readText()}}catch(error){return {text:'',error:error.name+': '+error.message}}});
   check(plainResult.text.includes('Love makes a home'),'plain clipboard readback matches source: '+JSON.stringify({plain:plainResult.text,error:plainResult.error,source:await page.locator('#copy').inputValue()}));
   await page.locator('#copyImage').click();
   await page.waitForFunction(() => document.querySelector('#status').textContent.includes('clipboard'));
   const imageClipboard=await page.evaluate(async()=>{const items=await navigator.clipboard.read();for(const item of items)if(item.types.includes('image/png')){const blob=await item.getType('image/png');return {type:blob.type,size:blob.size};}return null;}).catch(()=>null);
   check(!!imageClipboard&&imageClipboard.type==='image/png'&&imageClipboard.size>100,'image clipboard writes a non-empty PNG blob');
  } else {
   check(await page.locator('#copyStyle').isVisible()&&await page.locator('#copyPlain').isVisible(),'clipboard actions remain available in '+browserName);
  }
  for(const width of [320,360,390,768,1024,1280]){
   await page.setViewportSize({width,height:900});await wait(60);
   const overflow=await page.evaluate(()=>{const width=document.documentElement.clientWidth;return [...document.querySelectorAll('body *')].map(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,display:s.display,position:s.position};}).filter(x=>x.width>0&&x.right>width+1&&x.display!=='none'&&x.position!=='fixed').slice(0,12);});check(overflow.length===0,'no horizontal overflow at '+width+'px: '+JSON.stringify(overflow));
  }
  await page.setViewportSize({width:390,height:844});await page.locator('#copy').focus();await page.keyboard.press('Tab');
  check(await page.locator(':focus').count()===1,'keyboard focus remains on a real control');
  await page.emulateMedia({reducedMotion:'reduce'});
  const duration=await page.locator('#download').evaluate(el=>getComputedStyle(el).transitionDuration);
  check(duration.split(',').every(v=>parseFloat(v)<=0.01),'reduced-motion preference minimizes transitions');
  check(pageErrors.length===0,'no uncaught browser errors: '+pageErrors.join('; '));
 } finally {await Promise.race([context.close().catch(()=>{}),wait(5000)]);await Promise.race([browser.close(),wait(5000)]);if(server.closeAllConnections)server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
 const report={result:failures.length?'FAIL':'PASS',checks,failures};process.stdout.write(JSON.stringify(report,null,2)+'\n');process.exit(failures.length?1:0);
})().catch(error=>{console.error(error);process.exitCode=1;server.close();});
