(function(){
"use strict";
var D=window.DataCheckData,H=window.DataCheckHelpers;
var state={network:"All",category:"All"};
function el(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var best=H.bestValueIds(D.BUNDLES);
function card(b){
 var n=D.NETWORKS[b.network];
 var isBest=best[H.category(b.days)]===b;
 return '<article class="card">'+(isBest?'<span class="badge">⭐ Best value</span>':'')+
 '<span class="net" style="background:'+n.color+';color:'+n.text+'">'+b.network+'</span>'+
 '<div class="size">'+H.fmtSize(b.sizeGB)+'</div>'+
 '<div class="price">'+H.fmtN(b.price)+' <span class="meta">· '+b.days+' day'+(b.days>1?"s":"")+'</span></div>'+
 '<div class="meta">'+H.fmtN(H.perGB(b))+' per GB'+(b.note?" · "+esc(b.note):"")+'</div>'+
 '<div class="meta">Dial <b>'+b.code+'</b> · <a href="'+b.source+'" target="_blank" rel="noopener">source</a> · verified '+b.verified+'</div>'+
 '<button class="act" data-copy="'+b.code+'">Copy '+b.code+'</button> '+
 '<a href="tel:'+encodeURIComponent(b.code)+'"><button class="act" type="button">Dial</button></a></article>';
}
function renderList(id,list,empty){
 el(id).innerHTML=list.length?'<div class="cards">'+list.map(card).join("")+"</div>":'<p class="meta">'+empty+"</p>";
 bindCopy();
}
function bindCopy(){
 document.querySelectorAll("[data-copy]").forEach(function(btn){
  btn.onclick=function(){var t=btn.getAttribute("data-copy");
   if(navigator.clipboard)navigator.clipboard.writeText(t);
   btn.textContent="Copied ✓";setTimeout(function(){btn.textContent="Copy "+t;},1500);};
 });
}
function chips(id,values,key){
 el(id).innerHTML=values.map(function(v){return '<button class="chip'+(state[key]===v?" on":"")+'" data-v="'+v+'">'+v+"</button>";}).join("");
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
  if(u&&u.first_name){var g=el("greeting");g.style.display="inline-block";g.textContent="👋 "+u.first_name;}
 }
}catch(e){}
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
})();
