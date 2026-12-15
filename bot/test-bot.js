/* Bot tests with mocked Telegram + in-memory KV. Run: node bot/test-bot.js */
import worker, { _test } from "./worker.js";
let pass=0,fail=0;
function ok(name,cond){if(cond)pass++;else{fail++;console.log("FAIL:",name);}}
const sent=[];
globalThis.fetch=async(url,opts)=>{
  const body=JSON.parse(opts.body);
  sent.push({url,body});
  if(url.includes("createInvoiceLink"))return{json:async()=>({ok:true,result:"https://t.me/$invoice"})};
  return{json:async()=>({ok:true,result:true})};
};
function mockKV(){const m=new Map();return{
  get:async k=>m.has(k)?m.get(k):null,
  put:async(k,v)=>{m.set(k,v);},
  list:async({prefix})=>({keys:[...m.keys()].filter(k=>k.startsWith(prefix)).map(name=>({name}))}),
  _m:m};}
const env={BOT_TOKEN:"test:token",SETUP_KEY:"setupkey",WEBHOOK_SECRET:"hooksecret",GAME_KV:mockKV()};
const msg=(text)=>({message:{chat:{id:111},from:{id:222},text}});
await _test.handleUpdate(env,msg("/start"));
ok("start replies with app button",sent.at(-1).body.reply_markup.inline_keyboard[0][0].web_app.url.includes("data-check"));
await _test.handleUpdate(env,msg("/best"));
ok("best lists snapshot",sent.at(-1).body.text.includes("45GB"));
await _test.handleUpdate(env,msg("/network glo"));
ok("network glo",sent.at(-1).body.text.includes("Glo best"));
await _test.handleUpdate(env,msg("/network xyz"));
ok("network usage",sent.at(-1).body.text.includes("Usage"));
await _test.handleUpdate(env,msg("/budget 2000"));
ok("budget reply",sent.at(-1).body.text.includes("2,000"));
await _test.handleUpdate(env,msg("/alerts"));
ok("alerts honest note",sent.at(-1).body.text.includes("manual"));
// pre-checkout
await _test.handleUpdate(env,{pre_checkout_query:{id:"q1",invoice_payload:"v1:222:alertpass:x",currency:"XTR",total_amount:25}});
ok("precheckout ok",sent.at(-1).body.ok===true);
await _test.handleUpdate(env,{pre_checkout_query:{id:"q2",invoice_payload:"v1:222:alertpass:x",currency:"XTR",total_amount:99}});
ok("precheckout rejects wrong amount",sent.at(-1).body.ok===false);
// payment grant + dedupe
const pay={message:{chat:{id:111},successful_payment:{invoice_payload:"v1:222:alertpass:x",telegram_payment_charge_id:"ch1"}}};
await _test.handleUpdate(env,pay);
ok("pass granted",parseInt(await env.GAME_KV.get("pass:222"))>Date.now());
const until1=await env.GAME_KV.get("pass:222");
await _test.handleUpdate(env,pay);
ok("replay no double grant",(await env.GAME_KV.get("pass:222"))===until1);
// webhook secret
let r=await worker.fetch(new Request("https://x/webhook",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(msg("/best"))}),env);
ok("webhook without secret 404",r.status===404);
r=await worker.fetch(new Request("https://x/webhook",{method:"POST",headers:{"content-type":"application/json","x-telegram-bot-api-secret-token":"hooksecret"},body:JSON.stringify(msg("/best"))}),env);
ok("webhook with secret ok",r.status===200);
r=await worker.fetch(new Request("https://x/setup?key=wrong"),env);
ok("setup wrong key 403",r.status===403);
r=await worker.fetch(new Request("https://x/setup?key=setupkey"),env);
ok("setup ok + KV yes",(await r.text()).includes("KV bound: yes"));
// KV-absent invoice refusal
const envNoKV={...env,GAME_KV:null};
r=await worker.fetch(new Request("https://x/api/invoice",{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),envNoKV);
ok("invoice refused without KV",r.status===503);
// initData validation: build a valid one
import { createHmac } from "node:crypto";
const user=JSON.stringify({id:222,first_name:"Test"});
const authDate=String(Math.floor(Date.now()/1000));
const check=`auth_date=${authDate}\nuser=${user}`;
const secret=createHmac("sha256","WebAppData").update(env.BOT_TOKEN).digest();
const hash=createHmac("sha256",secret).update(check).digest("hex");
const initData=new URLSearchParams({auth_date:authDate,user,hash}).toString();
const validated=await _test.validateInitData(env,initData);
ok("initData valid",validated&&validated.id===222);
ok("initData tampered rejected",await _test.validateInitData(env,initData.replace("Test","Evil"))===null);
r=await worker.fetch(new Request("https://x/api/invoice",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({initData})}),env);
const inv=await r.json();
ok("invoice link created",inv.ok===true&&inv.link.includes("t.me"));
console.log(`\n${pass}/${pass+fail} bot tests passed`);
process.exit(fail?1:0);
