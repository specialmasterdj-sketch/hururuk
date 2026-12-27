(function(){
const D=window.HRK, KEY='hrk_orders', SOLD='hrk_sold', fns=[];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(_){return d}};
const load=()=>read(KEY,[]);
const save=a=>{localStorage.setItem(KEY,JSON.stringify(a.slice(-300)));tell()};
const tell=()=>fns.forEach(f=>f());
addEventListener('storage',e=>{if(e.key===KEY||e.key===SOLD||e.key===null)tell()});

const cents=n=>Math.round(n*100);
const button=it=>it.btn||D.cooker.kind[it.cook]||0; // cooker button M1-M3, 0 = not set yet (rice cake)
 const byId=id=>D.items.find(i=>i.id===id), topById=id=>D.toppings.find(t=>t.id===id);
const unit=l=>(cents(byId(l.id).price)+(l.tops||[]).reduce((s,t)=>s+cents(topById(t).price),0))/100;
const totals=lines=>{const sub=lines.reduce((s,l)=>s+cents(unit(l))*l.qty,0),tax=Math.round(sub*D.taxRate);return{sub:sub/100,tax:tax/100,total:(sub+tax)/100}};
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()};

const hasRaw=lines=>lines.some(l=>byId(l.id).raw||(l.tops||[]).some(t=>topById(t).raw));

const SOURCES={APP:'HURURUK app',KIOSK:'Kiosk',DOORDASH:'DoorDash',UBEREATS:'Uber Eats',GRUBHUB:'Grubhub'};
const NEXT={new:'making',making:'ready',ready:'done'};

function place(o){
 if(!SOURCES[o.source])throw Error('unknown source '+o.source);
 if(!o.lines||!o.lines.length)throw Error('empty order');
 const off=sold(o.store);
 o.lines.forEach(l=>{const it=byId(l.id);
  if(!it)throw Error('unknown item '+l.id);
  if(!(l.qty>0&&Number.isInteger(l.qty)))throw Error('bad quantity');
  const t=l.tops||[],ok=it.tops==='all'?D.toppings.map(x=>x.id):it.tops==='rabokki'?D.rabokkiTops:[];
  if(o.mode==='dine'&&t.length)throw Error('dine-in toppings are paid at the counter');
  if(t.length>D.maxTops||new Set(t).size!==t.length||t.some(x=>!ok.includes(x)))throw Error('bad toppings for '+l.id);
  const gone=[l.id].concat(t).find(x=>off.includes(x));
  if(gone){const x=Error('sold out');x.sold=gone;throw x}});
 if(o.cook==='kit'&&hasRaw(o.lines))throw Error('raw items cannot go in a kit');
 const all=load(),now=Date.now(),today=all.filter(x=>x.store===o.store&&day(x.at)===day(now));
 const rec=Object.assign({cook:'self',phone:'',when:0,ref:'',test:false},o,totals(o.lines),
  {id:now.toString(36)+Math.random().toString(36).slice(2,6),no:today.reduce((m,x)=>Math.max(m,x.no),100)+1,at:now,status:'new',steps:{new:now},paid:!['APP','KIOSK'].includes(o.source)});
 all.push(rec);save(all);return rec;
}
function move(id,status){const a=load(),o=a.find(x=>x.id===id);if(!o)return;o.status=status;o.steps[status]=Date.now();save(a)}
function paid(id){const a=load(),o=a.find(x=>x.id===id);if(o){o.paid=true;save(a)}}
const sold=store=>read(SOLD,{})[store]||[];
function toggleSold(store,id){const s=read(SOLD,{}),l=s[store]||[];s[store]=l.includes(id)?l.filter(x=>x!==id):l.concat(id);localStorage.setItem(SOLD,JSON.stringify(s));tell()}

window.ORD={list:load,get:id=>load().find(o=>o.id===id),place,move,paid,totals,unit,hasRaw,button,byId,topById,sold,toggleSold,on:f=>fns.push(f),SOURCES,NEXT,
 clearTests:()=>save(load().filter(o=>!o.test))};
})();
