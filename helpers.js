(function(root,factory){if(typeof module!=="undefined"&&module.exports)module.exports=factory();else root.DataCheckHelpers=factory();})(typeof self!=="undefined"?self:this,function(){
"use strict";
function perGB(b){return b.price/b.sizeGB;}
function fmtN(n){return "₦"+Math.round(n).toLocaleString("en-NG");}
function fmtSize(gb){return gb<1?Math.round(gb*1000)+"MB":(gb%1===0?gb:gb.toFixed(2).replace(/0$/,""))+"GB";}
function category(days){return days<=2?"Daily":days<=7?"Weekly":"Monthly";}
function filterBundles(list,opts){
 opts=opts||{};
 return list.filter(function(b){
  if(opts.network&&opts.network!=="All"&&b.network!==opts.network)return false;
  if(opts.category&&opts.category!=="All"&&category(b.days)!==opts.category)return false;
  if(opts.maxPrice&&b.price>opts.maxPrice)return false;
  if(opts.minGB&&b.sizeGB<opts.minGB)return false;
  if(opts.minDays&&b.days<opts.minDays)return false;
  return true;
 });
}
function sortBundles(list,mode){
 var a=list.slice();
 if(mode==="price")a.sort(function(x,y){return x.price-y.price;});
 else if(mode==="size")a.sort(function(x,y){return y.sizeGB-x.sizeGB;});
 else a.sort(function(x,y){return perGB(x)-perGB(y);});
 return a;
}
function bestWithinBudget(list,budget,network){
 var f=filterBundles(list,{maxPrice:budget,network:network||"All"});
 // Prefer most data; tie-break lower ₦/GB, then longer validity
 f.sort(function(x,y){return y.sizeGB-x.sizeGB||perGB(x)-perGB(y)||y.days-x.days;});
 return f.slice(0,5);
}
function needFinder(list,gb,days,network){
 var f=filterBundles(list,{minGB:gb,minDays:days,network:network||"All"});
 f.sort(function(x,y){return x.price-y.price||perGB(x)-perGB(y);});
 return f.slice(0,5);
}
function bestValueIds(list){
 // best ₦/GB per category
 var best={};
 list.forEach(function(b){var c=category(b.days);if(!best[c]||perGB(b)<perGB(best[c]))best[c]=b;});
 return best;
}
return{perGB:perGB,fmtN:fmtN,fmtSize:fmtSize,category:category,filterBundles:filterBundles,sortBundles:sortBundles,bestWithinBudget:bestWithinBudget,needFinder:needFinder,bestValueIds:bestValueIds};
});
