'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const { webkit } = require('playwright');
const html = fs.readFileSync('index.html', 'utf8');
const formats = [['story',1080,1920],['portrait',1080,1350],['square',1080,1080],['landscape',1920,1080]];
const failures = [];
let checks = 0;
const check = (condition, label) => { checks++; try { assert.ok(condition, label); } catch (error) { failures.push(label + ': ' + error.message); } };
const server = http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});res.end(html)});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser = await webkit.launch({headless:true});
 const context = await browser.newContext({
  viewport:{width:390,height:844},
  deviceScaleFactor:3,
  isMobile:true,
  hasTouch:true,
  acceptDownloads:true,
  userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'
 });
 const page = await context.newPage(), pageErrors=[];
 page.setDefaultTimeout(12000);page.setDefaultNavigationTimeout(15000);
 page.on('pageerror',error=>pageErrors.push(error.message));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('#download');
  await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2500))]));
  await page.locator('#copy').fill('Safari export acceptance — words with feeling.');
  await page.locator('#styles [data-style="vibrant"]').click();
  for(const [format,width,height] of formats){
   await page.locator('#canvasOptions [data-format="'+format+'"]').click();
   const result=await page.evaluate(async()=>{
    const original=HTMLAnchorElement.prototype.click;let href=null;
    HTMLAnchorElement.prototype.click=function(){href=this.href};
    try{
     await download();
     if(!href)throw new Error('Download did not create a PNG link: '+document.querySelector('#status').textContent);
     const response=await fetch(href);if(!response.ok)throw new Error('PNG blob URL could not be read');
     const blob=await response.blob(),bytes=new Uint8Array(await blob.arrayBuffer());
     const imageUrl=URL.createObjectURL(blob),img=new Image();
     try{
      await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('PNG could not be decoded by WebKit'));img.src=imageUrl});
      const sample=document.createElement('canvas');sample.width=24;sample.height=24;
      const sampleCtx=sample.getContext('2d');sampleCtx.drawImage(img,0,0,24,24);
      const pixels=sampleCtx.getImageData(0,0,24,24).data,unique=new Set();
      for(let i=0;i<pixels.length;i+=4)unique.add(pixels[i]+','+pixels[i+1]+','+pixels[i+2]+','+pixels[i+3]);
      return {type:blob.type,size:blob.size,signature:Array.from(bytes.slice(0,8)),width:img.naturalWidth,height:img.naturalHeight,uniqueColors:unique.size};
     }finally{URL.revokeObjectURL(imageUrl)}
    }finally{HTMLAnchorElement.prototype.click=original}
   });
   check(result.type==='image/png'&&result.size>100,format+' creates a non-empty PNG');
   check(JSON.stringify(result.signature)===JSON.stringify([137,80,78,71,13,10,26,10]),format+' has a valid PNG signature');
   check(result.width===width&&result.height===height,format+' has exact output dimensions');
   check(result.uniqueColors>2,format+' contains visible artwork rather than a blank image');
  }
  const share=await page.evaluate(async()=>{
   Object.defineProperty(navigator,'userAgent',{configurable:true,value:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'});
   Object.defineProperty(navigator,'canShare',{configurable:true,value:payload=>!!(payload&&payload.files&&payload.files.length)});
   Object.defineProperty(navigator,'share',{configurable:true,value:async payload=>{window.__textureSharedFile=payload.files[0]}});
   await download();
   const file=window.__textureSharedFile;if(!file)throw new Error('iPhone Save Image/Files share route was not invoked');
   const bytes=new Uint8Array(await file.arrayBuffer());
   return {name:file.name,type:file.type,size:file.size,signature:Array.from(bytes.slice(0,8)),status:document.querySelector('#status').textContent};
  });
  check(share.name==='texture-creation.png'&&share.type==='image/png'&&share.size>100,'iPhone share route receives a real PNG file');
  check(JSON.stringify(share.signature)===JSON.stringify([137,80,78,71,13,10,26,10]),'iPhone share route receives a valid PNG signature');
  check(share.status.includes('PNG shared'),'iPhone share route reports success only after the share promise resolves');
  check(pageErrors.length===0,'no uncaught WebKit browser errors: '+pageErrors.join('; '));
 }finally{
  await Promise.race([context.close().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,4000))]);
  await Promise.race([browser.close().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,4000))]);
  if(server.closeAllConnections)server.closeAllConnections();
  await new Promise(resolve=>server.close(resolve));
 }
 const report={result:failures.length?'FAIL':'PASS',checks,failures};
 process.stdout.write(JSON.stringify(report,null,2)+'\\n');
 process.exit(failures.length?1:0);
})().catch(error=>{process.stderr.write(String(error.stack||error)+'\\n');if(server.closeAllConnections)server.closeAllConnections();server.close();process.exitCode=1});
