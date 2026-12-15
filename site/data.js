/* DataCheck Naija bundle data — verified 2026-12-15. See SOURCES.md.
   sizeGB = main/anytime data. Bonus/night extras in note, not counted. */
(function(root,factory){if(typeof module!=="undefined"&&module.exports)module.exports=factory();else root.DataCheckData=factory();})(typeof self!=="undefined"?self:this,function(){
"use strict";
var VERIFIED="15 Dec 2026";
var NETWORKS={
 MTN:{color:"#ffcc00",text:"#111",code:"*312#",source:"https://www.mtn.ng/data-plans-overview/",confidence:"Official page"},
 Airtel:{color:"#e40000",text:"#fff",code:"*312#",source:"https://www.airtel.com.ng/ng/personal/data/data_offers/data_plans",confidence:"Official page"},
 Glo:{color:"#00a651",text:"#fff",code:"*312#",source:"https://www.gloworld.com/ng/glo-revised-data-bundles",confidence:"Official page"},
 T2:{color:"#7b2d8b",text:"#fff",code:"*312#",source:"https://awajis.com/9mobile-nigeria-data-plans/",confidence:"NCC tariff filing via two consistent sources — T2 publishes no prices on its own site"}
};
function b(network,sizeGB,price,days,note){return{network:network,sizeGB:sizeGB,price:price,days:days,note:note||"",code:NETWORKS[network].code,source:NETWORKS[network].source,verified:VERIFIED};}
var BUNDLES=[
 // MTN daily
 b("MTN",0.11,100,1),b("MTN",0.23,200,1),b("MTN",0.5,350,1),b("MTN",1,500,1,"+1.5 voice mins"),
 b("MTN",2.5,750,1,"App bundle"),b("MTN",3.5,1000,1),b("MTN",4.5,1000,1),
 // MTN weekly
 b("MTN",0.5,500,7,"+1GB YouTube Night"),b("MTN",1,800,7,"+1GB YouTube Night"),b("MTN",1.5,1000,7,"+1GB YouTube Night"),
 b("MTN",3.5,1500,7),b("MTN",6,2500,7),b("MTN",11,3500,7),b("MTN",15,4000,7),b("MTN",20,5000,7,"App/digital channels"),
 // MTN monthly
 b("MTN",2,1500,30,"+2 mins, 2GB YouTube Night"),b("MTN",2.7,2000,30,"+2 mins"),b("MTN",3.5,2500,30,"+5 mins"),
 b("MTN",7,3500,30),b("MTN",10,4500,30,"+10 mins"),b("MTN",12.5,5500,30),b("MTN",16.5,6500,30,"+10 mins"),
 b("MTN",18.6,5500,30,"Always On"),b("MTN",20,7500,30),b("MTN",25,9000,30),b("MTN",36,11000,30),
 b("MTN",45,9000,30,"Always On"),b("MTN",65,16000,30),b("MTN",75,18000,30),
 // Airtel daily/binge
 b("Airtel",0.075,75,1),b("Airtel",0.11,100,1),b("Airtel",0.5,350,1),
 b("Airtel",1,500,1,"Binge"),b("Airtel",2,600,2,"Binge"),b("Airtel",3,750,2,"Binge"),
 b("Airtel",4,1000,2,"Binge"),b("Airtel",6,1500,2,"Binge"),
 // Airtel weekly
 b("Airtel",0.5,500,7),b("Airtel",1,800,7),b("Airtel",1.5,1000,7,"+2GB YouTube Night"),
 b("Airtel",4,1500,7,"+2GB YouTube Night"),b("Airtel",6,2000,7),b("Airtel",8,2500,7),
 b("Airtel",10,3000,7),b("Airtel",20,5000,7),
 // Airtel monthly
 b("Airtel",2,1500,30,"+2GB YouTube Night"),b("Airtel",3,2000,30),b("Airtel",4,2500,30),
 b("Airtel",8,3000,30),b("Airtel",10,4000,30),b("Airtel",13,5000,30),b("Airtel",18,6000,30),
 b("Airtel",25,8000,30),b("Airtel",35,10000,30),b("Airtel",60,15000,30),b("Airtel",100,20000,30),
 // Glo (main data; night bonus in note)
 b("Glo",0.12,100,1,"+5MB night"),b("Glo",0.25,200,2,"+25MB night"),
 b("Glo",0.55,500,7,"+1GB night"),b("Glo",1.7,1000,7,"+2GB night"),b("Glo",4,1500,7,"+2GB night"),
 b("Glo",6.5,2000,7,"+2.5GB night"),b("Glo",22,5000,7,"+2.5GB night"),
 b("Glo",2.2,1500,30,"+3GB night"),b("Glo",3.25,2000,30,"+3GB night"),b("Glo",8.5,3000,30,"+2GB night"),
 b("Glo",14.5,5000,30,"+2GB night"),b("Glo",38,10000,30,"+4GB night"),
 // T2 (NCC filing)
 b("T2",0.04,50,1),b("T2",0.083,100,1,"+50MB social"),b("T2",0.15,150,1,"+100MB night"),b("T2",0.25,200,1),
 b("T2",0.65,500,7,"+100MB social"),b("T2",3.4,1500,7),
 b("T2",2,1000,30),b("T2",2.3,1200,30),b("T2",3.2,1500,30),b("T2",4.5,2000,30),b("T2",5.2,2500,30),
 b("T2",8.4,4000,30),b("T2",11.4,5000,30),b("T2",23,10000,30),b("T2",47,20000,30),b("T2",118,50000,30)
];
return{VERIFIED:VERIFIED,NETWORKS:NETWORKS,BUNDLES:BUNDLES,DATA_VERSION:"2026-12-15"};
});
