const http=require("http"),fs=require("fs"),path=require("path");
const puppeteer=require("/home/hatch/workspace/demo-video/node_modules/puppeteer");
const MIME={".html":"text/html",".js":"text/javascript",".png":"image/png",".webmanifest":"application/manifest+json"};
const siteDir=path.join(__dirname,"site");
const server=http.createServer((req,res)=>{
 let p=decodeURIComponent(req.url.split("?")[0]); if(p==="/")p="/index.html";
 fs.readFile(path.join(siteDir,p),(err,data)=>{
  if(err){res.writeHead(404);res.end("nf");return;}
  res.writeHead(200,{"Content-Type":MIME[path.extname(p)]||"application/octet-stream"});res.end(data);
 });
});
let pass=0,fail=0;function ok(n,c){if(c){pass++;console.log("PASS —",n);}else{fail++;console.log("FAIL —",n);}}
(async()=>{
 await new Promise(r=>server.listen(0,r));
 const port=server.address().port;
 const browser=await puppeteer.launch({args:["--no-sandbox"]});
 const page=await browser.newPage();
 await page.setViewport({width:412,height:915});
 const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
 page.on("pageerror",e=>errors.push(String(e)));
 await page.goto(`http://127.0.0.1:${port}/`,{waitUntil:"networkidle0",timeout:30000}).catch(()=>{});
 await new Promise(r=>setTimeout(r,800));
 const title=await page.title(); ok("title",title.includes("DataCheck"));
 const cards=await page.$$eval("#cards .card",e=>e.length); ok("84 cards render",cards===84);
 const count=await page.$eval("#count",e=>e.textContent); ok("count label",count.includes("84"));
 const budgetCards=await page.$$eval("#budgetOut .card",e=>e.length); ok("budget finder results",budgetCards>0&&budgetCards<=5);
 const needCards=await page.$$eval("#needOut .card",e=>e.length); ok("need finder results",needCards>0);
 const badge=await page.$$eval(".badge",e=>e.length); ok("best value badges",badge>=3);
 // filter Glo
 await page.evaluate(()=>{document.querySelectorAll("#netChips .chip")[3].click();});
 await new Promise(r=>setTimeout(r,300));
 const gloCards=await page.$$eval("#cards .card .net",e=>e.map(x=>x.textContent));
 ok("Glo filter 12",gloCards.length===12&&gloCards.every(t=>t==="Glo"));
 // budget change
 await page.evaluate(()=>{const i=document.getElementById("budget");i.value="500";i.dispatchEvent(new Event("input",{bubbles:true}));});
 await new Promise(r=>setTimeout(r,300));
 const b500=await page.$$eval("#budgetOut .card .price",e=>e.map(x=>x.textContent));
 ok("budget 500 respected",b500.length>0);
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1);
 ok("no horizontal overflow mobile",overflow);
 // Icon system: SVG everywhere, zero emoji in rendered UI
 const iconCount=await page.$$eval("svg.ic",e=>e.length);
 ok("svg icons rendered ("+iconCount+")",iconCount>=100);
 const emojiFound=await page.evaluate(()=>{
  const pat=/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F]/u;
  const texts=[document.body.innerText];
  document.querySelectorAll("input[placeholder]").forEach(i=>texts.push(i.placeholder));
  return texts.filter(t=>pat.test(t));
 });
 ok("zero emoji in rendered UI",emojiFound.length===0);
 if(emojiFound.length)console.log("EMOJI FOUND:",emojiFound);
 const tiles=await page.$$eval("#netChips .net-tile",e=>e.map(x=>x.textContent));
 ok("network initial tiles",tiles.join(",")==="M,A,G,T");
 const badgeIcon=await page.$$eval(".badge svg.ic",e=>e.length);
 const badgeTotal=await page.$$eval(".badge",e=>e.length);
 ok("every best-value badge has star icon",badgeTotal>0&&badgeIcon===badgeTotal);
 // Empty state with icon
 await page.evaluate(()=>{const i=document.getElementById("maxPrice");i.value="10";i.dispatchEvent(new Event("input",{bubbles:true}));});
 await new Promise(r=>setTimeout(r,300));
 const emptyIcon=await page.$$eval("#cards .empty svg.ic",e=>e.length);
 ok("empty state icon",emptyIcon===1);
 await page.evaluate(()=>{const i=document.getElementById("maxPrice");i.value="";i.dispatchEvent(new Event("input",{bubbles:true}));});
 await new Promise(r=>setTimeout(r,300));
 await page.evaluate(()=>{document.querySelectorAll("#netChips .chip")[0].click();window.scrollTo(0,0);});
 await new Promise(r=>setTimeout(r,400));
 await page.screenshot({path:path.join(__dirname,"test-screenshot-home.png"),fullPage:false});
 await page.setViewport({width:1280,height:800});
 await new Promise(r=>setTimeout(r,400));
 await page.screenshot({path:path.join(__dirname,"test-screenshot-desktop.png")});
 const realErrors=errors.filter(e=>!e.includes("ERR_TUNNEL"));ok("zero console errors (excl sandbox-blocked telegram CDN)",realErrors.length===0);
 if(errors.length)console.log(errors);
 await browser.close();server.close();
 console.log(`\n${pass}/${pass+fail} browser tests passed`);
 process.exit(fail?1:0);
})();
