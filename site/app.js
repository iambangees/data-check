(function(){
"use strict";
var D=window.DataCheckData,H=window.DataCheckHelpers,I=window.DataCheckIcons;
var state={network:"All",category:"All"};
function el(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var best=H.bestValueIds(D.BUNDLES);
/* Clean initial-letter tiles in network colours (no copied logos). */
function netTile(name){
 var n=D.NETWORKS[name];
 return '<span class="net-tile" aria-hidden="true" style="background:'+n.color+';color:'+n.text+'">'+esc(name.charAt(0))+"</span>";
}
function card(b){
 var n=D.NETWORKS[b.network];
 var isBest=best[H.category(b.days)]===b;
 return '<article class="card" style="--net:'+n.color+'">'+
 (isBest?'<span class="badge">'+I.icon("star",13)+"Best value</span>":"")+
 '<div class="card-head">'+netTile(b.network)+
 '<span class="net" style="background:'+n.color+';color:'+n.text+'">'+b.network+"</span></div>"+
 '<div class="size">'+H.fmtSize(b.sizeGB)+"</div>"+
 '<div class="price">'+H.fmtN(b.price)+' <span class="meta">· '+b.days+" day"+(b.days>1?"s":"")+"</span></div>"+
 '<div class="meta-row">'+I.icon("gauge",16)+"<span><b>"+H.fmtN(H.perGB(b))+"</b> per GB</span>"+
   (b.note?'<span aria-hidden="true">·</span>'+I.icon("note",15)+"<span>"+esc(b.note)+"</span>":"")+"</div>"+
 '<div class="meta-row">'+I.icon("hash",15)+"<span>Dial <b>"+b.code+"</b></span>"+
   '<span aria-hidden="true">·</span><a href="'+b.source+'" target="_blank" rel="noopener">source'+I.icon("external",13)+"</a>"+
   '<span aria-hidden="true">·</span>'+I.icon("shieldCheck",15)+"<span>verified "+b.verified+"</span></div>"+
 '<div class="card-actions"><button class="act" data-copy="'+b.code+'">'+I.icon("copy",16)+"Copy "+b.code+"</button>"+
 '<a href="tel:'+encodeURIComponent(b.code)+'"><button class="act ghost" type="button">'+I.icon("phone",16)+"Dial</button></a></div></article>";
}
function renderList(id,list,empty){
 el(id).innerHTML=list.length?'<div class="cards">'+list.map(card).join("")+"</div>":
  '<div class="empty">'+I.icon("inbox",34)+"<p>"+empty+"</p></div>";
 bindCopy();
}
function bindCopy(){
 document.querySelectorAll("[data-copy]").forEach(function(btn){
  btn.onclick=function(){var t=btn.getAttribute("data-copy");
   if(navigator.clipboard)navigator.clipboard.writeText(t);
   btn.classList.add("copied");
   btn.innerHTML=I.icon("check",16)+"Copied";
   setTimeout(function(){btn.classList.remove("copied");btn.innerHTML=I.icon("copy",16)+"Copy "+t;},1500);};
 });
}
var CAT_ICONS={All:"grid",Daily:"sun",Weekly:"calendarRange",Monthly:"calendar"};
function chips(id,values,key){
 el(id).innerHTML=values.map(function(v){
  var lead=(key==="network"&&v!=="All")?netTile(v):I.icon(key==="network"?"signal":(CAT_ICONS[v]||"grid"),16);
  return '<button class="chip'+(state[key]===v?" on":"")+'" data-v="'+v+'" aria-pressed="'+(state[key]===v)+'">'+lead+v+"</button>";
 }).join("");
 el(id).querySelectorAll(".chip").forEach(function(c){c.onclick=function(){state[key]=c.getAttribute("data-v");chips(id,values,key);renderCompare();};});
}
function renderCompare(){
 var max=parseFloat(el("maxPrice").value)||null;
 var list=H.sortBundles(H.filterBundles(D.BUNDLES,{network:state.network,category:state.category,maxPrice:max}),el("sort").value);
 el("count").textContent=list.length+" bundles · sorted by "+el("sort").selectedOptions[0].textContent;
 renderList("cards",list,"No bundles match — try a higher max price.");
 el("cards").className="cards";
}
function renderFinders(){
 var budget=parseFloat(el("budget").value)||0;
 renderList("budgetOut",H.bestWithinBudget(D.BUNDLES,budget,el("budgetNet").value),"Nothing within that budget — smallest bundles start at ₦50.");
 var gb=parseFloat(el("needGB").value)||0,days=parseFloat(el("needDays").value)||0;
 renderList("needOut",H.needFinder(D.BUNDLES,gb,days),"No single bundle covers that — try fewer GB/days or buy two bundles.");
}
I.hydrate(document);
chips("netChips",["All","MTN","Airtel","Glo","T2"],"network");
chips("catChips",["All","Daily","Weekly","Monthly"],"category");
["budget","budgetNet","needGB","needDays"].forEach(function(id){el(id).addEventListener("input",renderFinders);el(id).addEventListener("change",renderFinders);});
el("sort").addEventListener("change",renderCompare);
el("maxPrice").addEventListener("input",renderCompare);
renderFinders();renderCompare();
// Telegram Mini App layer
try{
 var tg=window.Telegram&&window.Telegram.WebApp;
 if(tg&&tg.initData){
  tg.ready();tg.expand();
  el("hubFooter").style.display="none";
  var u=tg.initDataUnsafe&&tg.initDataUnsafe.user;
  if(u&&u.first_name){var g=el("greeting");g.style.display="inline-flex";g.innerHTML=I.icon("user",15)+esc(u.first_name);}
 }
}catch(e){}
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (r) { r.update().catch(function () {}); }).catch(function(){});
})();

/* SW update: reload once when a new version takes over. */
if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
  var __hadSW = !!navigator.serviceWorker.controller, __relSW = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (__hadSW && !__relSW) { __relSW = true; location.reload(); }
  });
}
