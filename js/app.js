{
const D=HRK, $=s=>document.querySelector(s), q=new URLSearchParams(location.search), KIOSK=q.has('kiosk');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'), money=n=>'$'+n.toFixed(2);
const TX={
en:{menu:'Menu',cook:'Cook along',orders:'My orders',demo:'Preview. Orders stay on this device and nothing is charged.',store:'Pick up at',dine:'Dine in',takeout:'Take out',opens:'opening soon',nosend:'This is a preview. Your order is NOT sent to the store, and no food will be made.',
 all:'Any heat',h0:'Mild',h1:'Medium',h2:'Hot',find:'Search the menu',none:'Nothing matches. Try another word or heat level.',
 cat:{sig:['House bowls','Built by HURURUK.'],soup:['Brothy shelf','Mild at the start, hottest at the end. About 4 minutes.'],stir:['Saucy shelf','Mild at the start, hottest at the end. About 5 and a half minutes.'],side:['Rice and bites',''],sweet:['Cool down',''],drink:['Drink fridge','']},
 new:'Only here',sold:'Sold out',your:'Your order',empty:'Your bowl is waiting. Pick a ramyun to start.',sub:'Subtotal',tax:'Tax',total:'Total',checkout:'Check out',view:'View order',add:'Add to order',save:'Save changes',
 soup:'Soup',stir:'Stir',tok:'Rice cake',heat:'Heat',comes:'Comes with',tops:'Toppings',upto:n=>`${n} of ${D.maxTops}`,photo:'Photos show the product or a serving idea. Each price is for one serving.',hero:['Hu, blow on it.<br>Ruruk, slurp it!','Take a ramyun off our shelf and cook it your way.'],heroGo:'Go to the shelf',protein:'Meat, egg and seafood',veg:'Vegetables',more:'Cheese and rice cake',note:'Note for the kitchen',noteph:'No scallion, extra napkins…',edit:'Edit',remove:'Remove',
 raw:'* Served raw or undercooked, or contains raw ingredients. Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions.',
 allergy:'We handle shellfish, squid, soy, egg, milk, wheat and sesame in one kitchen. Tell our staff about any allergy before you order.',
 co:'Almost there',name:'Name for the order',phone:'Phone number',phn:'Only used if there is a question about your order.',when:'When',asap:'Now',min:n=>`In ${n} min`,
 how:'How would you like your ramyun?',us:['Cooked for you','We cook it and pack the noodles and broth separately.'],kit:['Cook-at-home kit','Everything portioned in a bowl. You add the boiling water.'],kitraw:'Not available with raw meat, seafood or raw egg (*).',
 pay:'Payment',counter:['Pay at the counter','Card or cash when you pick up.'],card:['Card, Apple Pay, Google Pay','Opens when online payment is connected.'],place:'Place order',
 eName:'Enter a name so we can call you.',ePhone:'Enter a 10-digit phone number.',eSold:n=>`${n} just sold out. Remove it to continue.`,eFail:'The order did not go through. Try again.',
 thanks:'Your number',st:{new:'Order received',making:'Preparing your bowl',ready:'Ready at the counter',done:'Picked up',cancelled:'Cancelled. Please ask at the counter.'},goCook:'Start cooking',again:'Order more',selfmsg:'Pick your toppings from the cooler, pay at the counter, get your bowl, then cook it at the ramyun station.',outmsg:'Show this number at the counter.',
 noOrders:'No orders yet.',toMenu:'See the menu',cookT:'Cook it, stir it, hururuk!',cookP:'Set your bowl on the cooker, press the same button here, and we will tell you what to do and when.',
 m:{1:'Soup',2:'Thick noodle',3:'Stir-fry'},askM:'Rice cakes: our staff will set the cooker for you.',startT:'Start timer',stopT:'Stop',plus:'+30 sec',ready:'Ready when you are',stirC:'Stir!',stirS:'Keep stirring every 10 seconds',coolT:'Toppings: pick them in the store',coolP:'Take the small cups you like from the topping cooler and pay for them at the counter with your ramyun, before you cook.',at:{cooler:'Open cooler',dry:'Shelf by the cooler',counter:'Ask at the counter (must be fully cooked)'},topPay:'Toppings are not in this total. Pick them from the cooler and pay at the counter before you cook.',ask:'Where will you slurp?',doors:{dine:['Cook it here','Pick a ramyun, add toppings from the cooler, cook it yourself.'],takeout:['Take it with me','Pick a ramyun and toppings here. We cook it or pack a kit.']},dropped:'We took the toppings off your order. For dine in, pick them from the cooler in the store.',fin:'Done. Hururuk!',
 steps:[['Build your bowl','Noodles first, then soup powder and all your toppings on top. Finish this before you press START.'],['Center the bowl','Use only the HURURUK paper bowl. Place it in the middle of the cooker.'],['Press M, then START','Check that the AUTO light is on. Water and time are automatic.'],['Stir often from the bottom','Every 10 seconds, until it stops. It keeps noodles from sticking and burning.'],['Wait 1 minute, then call our staff','The bowl is very hot. Our staff will move it for you.']],
 tap:'Touch to order',foot:'HURURUK is the ramyun bar inside Kimchi Mart. Hururuk is the sound of a good noodle slurp.',brands:'Product names belong to their makers. HURURUK cooks and serves their noodles and is not affiliated with them.',another:'New order'},
ko:{menu:'메뉴',cook:'같이 끓이기',orders:'내 주문',demo:'미리보기입니다. 주문은 이 기기에만 저장되고 결제되지 않습니다.',store:'받는 매장',dine:'매장에서',takeout:'포장',opens:'곧 오픈',nosend:'미리보기 주문입니다. 매장에 전달되지 않으며 음식도 준비되지 않습니다.',
 all:'맵기 전체',h0:'순한맛',h1:'중간',h2:'매운맛',find:'메뉴 찾기',none:'맞는 메뉴가 없습니다. 다른 단어나 맵기로 찾아보세요.',
 cat:{sig:['후루룩이 만든 그릇','우리가 직접 짠 메뉴.'],soup:['국물 선반','순한 것부터 매운 것 순서. 약 4분.'],stir:['비빔·볶음 선반','순한 것부터 매운 것 순서. 약 5분 30초.'],side:['밥과 곁들임',''],sweet:['입 식히기',''],drink:['음료 냉장고','']},
 new:'김치마트 단독',sold:'품절',your:'내 주문',empty:'그릇이 비어 있어요. 라면부터 골라 보세요.',sub:'소계',tax:'세금',total:'합계',checkout:'주문하기',view:'주문 보기',add:'담기',save:'수정 완료',
 soup:'국물',stir:'볶음',tok:'떡볶이',heat:'맵기',comes:'기본 구성',tops:'토핑',upto:n=>`${n} / ${D.maxTops}개`,photo:'사진은 제품 포장이나 조리 예시입니다. 가격은 1인분(1개) 기준입니다.',hero:['후~ 불고,<br>루룩!','라면 선반에서 하나 골라 내 손으로 끓여 드세요.'],heroGo:'라면 선반 보기',protein:'고기·계란·해산물',veg:'채소',more:'치즈·떡',note:'주방에 남길 말',noteph:'대파 빼주세요, 냅킨 많이…',edit:'수정',remove:'삭제',
 raw:'* 날것이거나 덜 익힌 재료가 들어 있습니다. 덜 익힌 고기, 해산물, 조개류, 계란은 식중독 위험을 높일 수 있으며 특정 질환이 있는 분은 더 주의해야 합니다.',
 allergy:'한 주방에서 갑각류, 오징어, 대두, 계란, 우유, 밀, 참깨를 다룹니다. 알레르기가 있으면 주문 전에 직원에게 알려 주세요.',
 co:'거의 다 됐어요',name:'주문자 이름',phone:'전화번호',phn:'주문에 문제가 있을 때만 연락합니다.',when:'받는 시간',asap:'지금',min:n=>`${n}분 뒤`,
 how:'라면을 어떻게 드릴까요?',us:['끓여서 포장','면과 국물을 따로 담아 드립니다.'],kit:['집에서 끓이는 키트','재료를 그릇에 담아 드립니다. 끓는 물만 부으세요.'],kitraw:'날고기, 날해산물, 날계란(*)이 있으면 고를 수 없습니다.',
 pay:'결제',counter:['카운터에서 결제','받으실 때 카드나 현금으로.'],card:['카드·Apple Pay·Google Pay','온라인 결제가 연결되면 열립니다.'],place:'주문 넣기',
 eName:'불러 드릴 이름을 적어 주세요.',ePhone:'전화번호 10자리를 적어 주세요.',eSold:n=>`${n}이(가) 방금 품절됐습니다. 빼고 다시 주문해 주세요.`,eFail:'주문이 들어가지 않았습니다. 다시 눌러 주세요.',
 thanks:'주문 번호',st:{new:'주문 접수',making:'그릇 준비 중',ready:'카운터에서 받아가세요',done:'수령 완료',cancelled:'취소된 주문입니다. 카운터에 문의해 주세요.'},goCook:'끓이기 시작',again:'더 주문하기',selfmsg:'쿨러에서 토핑을 골라 카운터에서 계산하고, 그릇을 받아 라면 조리대에서 끓이세요.',outmsg:'카운터에서 이 번호를 보여 주세요.',
 noOrders:'아직 주문이 없습니다.',toMenu:'메뉴 보기',cookT:'끓이고, 젓고, 후루룩!',cookP:'그릇을 조리기에 올리고 같은 버튼을 여기서도 누르세요. 언제 무엇을 할지 알려 드립니다.',
 m:{1:'국물',2:'굵은 면',3:'볶음'},askM:'떡볶이·라볶이는 직원이 조리기를 맞춰 드립니다.',startT:'타이머 시작',stopT:'정지',plus:'+30초',ready:'준비되면 시작하세요',stirC:'저어 주세요!',stirS:'10초마다 저어 주세요',coolT:'토핑은 매장에서 고르세요',coolP:'토핑 쿨러에서 원하는 작은 용기를 골라, 끓이기 전에 카운터에서 라면과 함께 계산하세요.',at:{cooler:'오픈 쿨러',dry:'쿨러 옆 선반',counter:'카운터에 말씀하세요 (완전히 익혀 드세요)'},topPay:'토핑 값은 이 금액에 없습니다. 쿨러에서 골라 끓이기 전에 카운터에서 계산하세요.',ask:'어디서 후루룩 하실까요?',doors:{dine:['여기서 끓이기','라면을 고르고, 쿨러에서 토핑을 집어 직접 끓입니다.'],takeout:['가져가기','라면과 토핑을 여기서 고르면 끓여 드리거나 키트로 싸 드립니다.']},dropped:'담아 둔 토핑은 뺐습니다. 매장에서는 쿨러에서 직접 고르세요.',fin:'완성! 후루룩~',
 steps:[['그릇 채우기','면을 먼저 넣고 스프와 토핑을 모두 면 위에 올리세요. START를 누르기 전에 끝내세요.'],['가운데 놓기','후루룩 종이 그릇만 사용하고 조리기 한가운데 놓으세요.'],['M 버튼, 그다음 START','AUTO 불이 켜졌는지 보세요. 물과 시간은 자동입니다.'],['바닥부터 자주 젓기','멈출 때까지 10초마다. 면이 붙거나 타지 않습니다.'],['1분 기다리고 직원 부르기','그릇이 매우 뜨겁습니다. 직원이 옮겨 드립니다.']],
 tap:'눌러서 주문하기',foot:'HURURUK은 김치마트 안의 라면 바입니다. 후루룩은 면을 맛있게 먹는 소리입니다.',brands:'제품명은 각 제조사의 것입니다. HURURUK은 제품을 조리해 판매하며 제조사와 제휴 관계가 아닙니다.',another:'새 주문'},
es:{menu:'Menú',cook:'Cocina',orders:'Mis pedidos',demo:'Vista previa. Los pedidos se quedan en este dispositivo y no se cobra nada.',store:'Recoger en',dine:'Comer aquí',takeout:'Para llevar',opens:'abre pronto',nosend:'Esto es una vista previa. Tu pedido NO se envía a la tienda y no se preparará comida.',
 all:'Todos',h0:'Suave',h1:'Medio',h2:'Picante',find:'Buscar en el menú',none:'No hay resultados. Prueba otra palabra o nivel de picante.',
 cat:{sig:['Tazones de la casa','Creados por HURURUK.'],soup:['Estante con caldo','Del más suave al más picante. Unos 4 minutos.'],stir:['Estante salteado','Del más suave al más picante. Unos 5 minutos y medio.'],side:['Arroz y bocados',''],sweet:['Para refrescar',''],drink:['Refrigerador de bebidas','']},
 new:'Solo aquí',sold:'Agotado',your:'Tu pedido',empty:'Tu tazón te espera. Elige un ramyun.',sub:'Subtotal',tax:'Impuesto',total:'Total',checkout:'Continuar',view:'Ver pedido',add:'Agregar',save:'Guardar cambios',
 soup:'Caldo',stir:'Salteado',tok:'Tteok',heat:'Picante',comes:'Incluye',tops:'Toppings',upto:n=>`${n} de ${D.maxTops}`,photo:'Las fotos muestran el producto o una sugerencia. Cada precio es por una porción.',hero:['Hu, sopla.<br>¡Ruruk, sorbe!','Toma un ramyun de nuestro estante y cocínalo a tu gusto.'],heroGo:'Ver el estante',protein:'Carne, huevo y mariscos',veg:'Verduras',more:'Queso y tteok',note:'Nota para la cocina',noteph:'Sin cebollín, más servilletas…',edit:'Editar',remove:'Quitar',
 raw:'* Se sirve crudo o poco cocido, o contiene ingredientes crudos. Consumir carnes, aves, mariscos o huevos crudos o poco cocidos puede aumentar el riesgo de enfermedades, sobre todo si tiene ciertas condiciones médicas.',
 allergy:'En la misma cocina usamos mariscos, calamar, soya, huevo, leche, trigo y sésamo. Avise al personal de cualquier alergia antes de ordenar.',
 co:'Ya casi',name:'Nombre para el pedido',phone:'Teléfono',phn:'Solo si hay alguna duda con tu pedido.',when:'Cuándo',asap:'Ahora',min:n=>`En ${n} min`,
 how:'¿Cómo quieres tu ramyun?',us:['Cocinado','Lo cocinamos y empacamos los fideos y el caldo por separado.'],kit:['Kit para casa','Todo en porciones en un tazón. Tú agregas agua hirviendo.'],kitraw:'No disponible con carne, mariscos o huevo crudos (*).',
 pay:'Pago',counter:['Pagar en el mostrador','Tarjeta o efectivo al recoger.'],card:['Tarjeta, Apple Pay, Google Pay','Disponible cuando se conecte el pago en línea.'],place:'Hacer pedido',
 eName:'Escribe un nombre para llamarte.',ePhone:'Escribe un teléfono de 10 dígitos.',eSold:n=>`${n} se acaba de agotar. Quítalo para continuar.`,eFail:'El pedido no se envió. Inténtalo de nuevo.',
 thanks:'Tu número',st:{new:'Pedido recibido',making:'Preparando tu tazón',ready:'Listo en el mostrador',done:'Entregado',cancelled:'Cancelado. Pregunta en el mostrador.'},goCook:'Empezar a cocinar',again:'Pedir más',selfmsg:'Elige toppings en el refrigerador, paga en el mostrador, recibe tu tazón y cocínalo en la estación de ramyun.',outmsg:'Muestra este número en el mostrador.',
 noOrders:'Aún no hay pedidos.',toMenu:'Ver el menú',cookT:'Cocina, revuelve, ¡hururuk!',cookP:'Pon tu tazón en la estufa, presiona el mismo botón aquí y te diremos qué hacer y cuándo.',
 m:{1:'Caldo',2:'Fideo grueso',3:'Salteado'},askM:'Tteok: nuestro personal ajusta la estufa por ti.',startT:'Iniciar',stopT:'Parar',plus:'+30 s',ready:'Cuando quieras',stirC:'¡Revuelve!',stirS:'Revuelve cada 10 segundos',coolT:'Los toppings se eligen en la tienda',coolP:'Toma los vasitos que quieras del refrigerador de toppings y págalos en el mostrador con tu ramyun, antes de cocinar.',at:{cooler:'Refrigerador abierto',dry:'Estante junto al refrigerador',counter:'Pídelos en el mostrador (cocinar por completo)'},topPay:'Los toppings no están en este total. Elígelos en el refrigerador y paga en el mostrador antes de cocinar.',ask:'¿Dónde vas a sorber?',doors:{dine:['Cocinar aquí','Elige un ramyun, toma toppings del refrigerador y cocina tú.'],takeout:['Para llevar','Elige ramyun y toppings aquí. Lo cocinamos o va en kit.']},dropped:'Quitamos los toppings de tu pedido. Para comer aquí, elígelos en el refrigerador de la tienda.',fin:'¡Listo! Hururuk',
 steps:[['Arma tu tazón','Primero los fideos, luego el polvo y todos los toppings encima. Termina antes de presionar START.'],['Centra el tazón','Usa solo el tazón de papel HURURUK, en el centro de la estufa.'],['Presiona M y luego START','Revisa que la luz AUTO esté encendida. Agua y tiempo automáticos.'],['Revuelve seguido desde el fondo','Cada 10 segundos, hasta que pare. Así no se pegan ni se queman.'],['Espera 1 minuto y llama al personal','El tazón está muy caliente. Nuestro personal lo mueve por ti.']],
 tap:'Toca para ordenar',foot:'HURURUK es la barra de ramyun dentro de Kimchi Mart. Hururuk es el sonido de sorber fideos.',brands:'Los nombres de productos pertenecen a sus fabricantes. HURURUK cocina y sirve sus fideos y no está afiliado a ellos.',another:'Nuevo pedido'}
};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('hrk_'+k))??d}catch(_){return d}}, put=(k,v)=>localStorage.setItem('hrk_'+k,JSON.stringify(v));
const open=D.stores.filter(s=>!s.opens);
let lang=get('lang',(navigator.language||'').startsWith('ko')?'ko':(navigator.language||'').startsWith('es')?'es':'en'), t=TX[lang]||TX[lang='en'];
let store=q.get('store')||get('store',open[0].id); if(!open.some(s=>s.id===store))store=open[0].id;
let mode=get('mode','dine'), cart=get('cart',[]).filter(l=>ORD.byId(l.id)&&(l.tops||[]).every(ORD.topById)), heat='', word='', panel=false, last=null;
const nm=o=>lang==='ko'?o.ko:lang==='es'&&o.es?o.es:o.en, tops=it=>it.tops==='all'?D.toppings:it.tops==='rabokki'?D.rabokkiTops.map(ORD.topById):[];
const lv=h=>h<=1?0:h<=3?1:2;
const heatOf=h=>`<span class="hrr"><span aria-hidden="true">${(lang==='ko'?['후','루','룩']:['hu','ru','ruk']).map((x,i)=>`<i class="${i<=lv(h)?'':'o'}">${x}</i>`).join('')}</span>${t['h'+lv(h)]}</span>`;
const kind=it=>({1:t.soup,2:t.stir,3:t.tok})[it.cook];
const warnBox=()=>{const w=D.warn[lang];return `<div class="hotbox"><h3>${ART.hot}<span>${w.word}<b>${w.head}</b></span></h3><p>${w.lead}</p><ol>${w.rules.map(r=>`<li><b>${r[0]}</b> ${r[1]}</li>`).join('')}</ol><p class="burn"><b>${w.burn[0]}</b> ${w.burn[1]}</p><p>${w.help}</p></div>`};
const selfCook=()=>mode==='dine'&&cart.some(l=>ORD.byId(l.id).cook);
let dropped=false;
function fixCart(){
 if(mode!=='dine'||!cart.some(l=>l.tops.length)){dropped=false;return}
 const out=[];cart.forEach(l=>{const n={...l,tops:[]},s=out.find(x=>x.id===n.id&&x.note===n.note);s?s.qty=Math.min(20,s.qty+n.qty):out.push(n)});
 cart=out;put('cart',cart);dropped=true}
const modeNote=()=>dropped?t.dropped:'';
const coolBox=l=>`<div class="cool"><h3>${t.coolT}</h3><p>${t.coolP}</p>${['cooler','dry','counter'].map(w=>{const a=l.filter(x=>(x.at||'cooler')===w);return a.length?`<h4>${t.at[w]}</h4><ul>${a.map(x=>`<li${ORD.sold(store).includes(x.id)?' class="off"':''}>${ART.top(x.id)}<span>${esc(nm(x))}${x.raw?' *':''}<b>${ORD.sold(store).includes(x.id)?t.sold:money(x.price)}</b></span></li>`).join('')}</ul>`:''}).join('')}</div>`;
const saveCart=()=>{put('cart',cart);drawPanel()};

function frame(){
 document.documentElement.lang=lang; document.body.classList.toggle('kiosk',KIOSK);
 $('#demo').hidden=D.live; $('#demo').textContent=t.demo;
 $('#logo').innerHTML=ART.logo(); $('#flogo').innerHTML=ART.logo(true);
 const v=view(); $('#nav').innerHTML=['menu','cook','orders'].map(x=>`<a href="#${x}"${v===x?' aria-current="page"':''}>${t[x]}</a>`).join('');
 document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
 $('#foot').innerHTML=`<p>${t.foot}</p><p>${t.allergy}</p><p>${t.raw}</p><p>${t.photo}</p><p>${t.brands}</p>`;
}
const view=()=>(location.hash.slice(1).split('/')[0]||'menu');
function route(top){
 fixCart();
 stopClock(); frame(); const [v,id]=location.hash.slice(1).split('/');
 if(v==='cook')drawCook(id); else if(v==='orders')drawOrders(); else if(v==='order')drawOrder(id); else drawMenu();
 if(top!==false)scrollTo(0,0); drawPanel();
}

const hit=it=>(!heat||(it.heat!==undefined&&lv(it.heat)===+heat))&&(!word||(it.en+' '+it.ko+' '+(it.es||'')).toLowerCase().includes(word.toLowerCase()));
function drawMenu(){
 $('#main').innerHTML=`<div class="hero"><div class="wrap"><h1>${t.hero[0]}</h1><p>${t.hero[1]}</p><button class="go" data-cat="sig">${t.heroGo}</button></div><img src="img/hero.jpg" width="1920" height="1075" alt=""></div>
 <div class="bar"><div class="wrap"><label for="store">${t.store}<select id="store"${KIOSK?' disabled':''}>${D.stores.map(s=>`<option value="${s.id}"${s.id===store?' selected':''}${s.opens?' disabled':''}>${s.name}${s.opens?' ('+t.opens+')':''}</option>`).join('')}</select></label>
</div><div class="wrap ask"><h2>${t.ask}</h2><div class="doors" role="group" aria-label="${t.ask}">${['dine','takeout'].map(m=>`<button data-mode="${m}" aria-pressed="${m===mode}"><b>${t.doors[m][0]}</b><span>${t.doors[m][1]}</span></button>`).join('')}</div><p id="mnote">${modeNote()}</p></div></div>
 <div class="wrap cols"><div class="tools"><div class="scroll" id="cats">${Object.keys(t.cat).map(c=>`<button data-cat="${c}">${t.cat[c][0]}</button>`).join('')}</div></div><div class="body"><div class="find"><input id="word" type="search" placeholder="${t.find}" aria-label="${t.find}" value="${esc(word)}"><div class="heat" role="group" aria-label="${t.heat}">${[['','all'],['0','h0'],['1','h1'],['2','h2']].map(([v,k])=>`<button data-heat="${v}" aria-pressed="${v===heat}">${t[k]}</button>`).join('')}</div></div><div id="list"></div></div></div><aside class="panel" id="panel" aria-label="${t.your}"></aside>`;
 drawList(); spy();
}
function drawList(){
 const off=ORD.sold(store);
 $('#list').innerHTML=Object.keys(t.cat).map(c=>{const a=D.items.filter(i=>i.cat===c&&hit(i));if(c==='soup'||c==='stir')a.sort((x,y)=>x.heat-y.heat||x.en.localeCompare(y.en));else if(c!=='sig')a.sort((x,y)=>x.en.localeCompare(y.en));if(!a.length)return'';
  return `<section class="cat ${c}" id="c-${c}"><h2>${t.cat[c][0]}</h2><p>${t.cat[c][1]}</p><div class="grid">${a.map(it=>{const s=off.includes(it.id);
   return `<button class="card" data-item="${it.id}"${s?' disabled':''}><span class="pic">${s?`<span class="tag">${t.sold}</span>`:it.tag?`<span class="tag">${t[it.tag]}</span>`:''}${ART.item(it)}</span><span class="txt"><span class="lab"><b>${esc(nm(it))}${it.raw?' *':''}</b>${lang==='ko'?`<small>${esc(it.en)}</small>`:`<small lang="ko">${esc(it.ko)}</small>`}<span class="foot"><span class="price">${money(it.price)}</span>${it.heat!==undefined?heatOf(it.heat):''}</span></span></span></button>`}).join('')}</div></section>`}).join('')||`<p class="none">${t.none}</p>`;
}
let pinned='';
function spy(){pinned='';const tabs=[...document.querySelectorAll('#cats button')];const mark=()=>{
  const line=innerWidth>1000?90:$('.tools').getBoundingClientRect().bottom,at=line+(innerHeight-line)*.3; let cur=tabs[0];
  for(const b of tabs){const s=$('#c-'+b.dataset.cat);if(s&&(s.getBoundingClientRect().top<at||innerHeight+scrollY>=document.documentElement.scrollHeight-4&&!pinned&&s.getBoundingClientRect().top<innerHeight*.6))cur=b}
  if(pinned)cur=tabs.find(b=>b.dataset.cat===pinned)||cur;
  for(const b of tabs){const on=b===cur;if((b.getAttribute('aria-current')==='true')!==on){b.setAttribute('aria-current',on);if(on)b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.offsetLeft-20})}}};
 mark();onscroll=()=>{if(view()==='menu'&&$('#cats'))mark()}}
for(const e of ['pointerdown','wheel','touchmove','keydown'])addEventListener(e,()=>{pinned=''},{passive:true});

const topNames=l=>(l.tops||[]).map(x=>esc(nm(ORD.topById(x)))).join(', ');
function drawPanel(){
 const n=cart.reduce((s,l)=>s+l.qty,0),T=ORD.totals(cart),p=$('#panel'),f=$('#fab');
 f.hidden=!n||view()!=='menu'||panel; f.innerHTML=`<span class="tray">${cart.slice(0,innerWidth>720?6:3).map(l=>ART.item(ORD.byId(l.id))).join('')}</span><span>${t.view} (${n})</span><span>${money(T.total)}</span>`;
 if(!p)return; p.classList.toggle('open',panel);
 p.innerHTML=`<h2>${t.your}<span>${n||''}</span><button class="x" id="shut" aria-label="Close">×</button></h2>`+(!n?`<div class="empty">${ART.item(D.items[0])}<p>${t.empty}</p></div>`:
 `<div class="lines">${cart.map((l,i)=>{const it=ORD.byId(l.id);return `<div class="ln"><b>${esc(nm(it))}</b><span class="price">${money(ORD.unit(l)*l.qty)}</span>${l.tops.length?`<small>+ ${topNames(l)}</small>`:''}${l.note?`<small>“${esc(l.note)}”</small>`:''}<span class="qty"><button data-dec="${i}" aria-label="−">−</button><output>${l.qty}</output><button data-inc="${i}" aria-label="+">+</button></span><button class="lnk" data-edit="${i}">${t.edit}</button></div>`}).join('')}</div>
 <div class="sum"><div><span>${t.sub}</span><span>${money(T.sub)}</span></div><div><span>${t.tax}</span><span>${money(T.tax)}</span></div><div class="t"><span>${t.total}</span><span>${money(T.total)}</span></div><button class="go" id="check">${t.checkout}</button></div>`);
}

let cur=null;
function openItem(id,i){const l=i===undefined?null:cart[i];cur={id,i,tops:l?[...l.tops]:[],qty:l?l.qty:1,note:l?l.note:''};panel=false;drawItem();$('#dlg').showModal()}
function drawItem(){
 const it=ORD.byId(cur.id),dine=mode==='dine',all=tops(it),list=dine?[]:all,off=ORD.sold(store),keep=$('#dlg .body')?.scrollTop||0;
 const btn=x=>{const on=cur.tops.includes(x.id);return `<button data-top="${x.id}" aria-pressed="${on}"${!on&&(cur.tops.length>=D.maxTops||off.includes(x.id))?' disabled':''}>${ART.top(x.id)}<b>${esc(nm(x))}${x.raw?' *':''}</b><span>${off.includes(x.id)?t.sold:'+'+money(x.price)}</span></button>`};
 $('#dlg').innerHTML=`<button class="x" data-close aria-label="Close">×</button><div class="it"><div class="stage" id="stage">${ART.item(it)}<div class="mytops" id="on">${cur.tops.map(ART.top).join('')}</div></div>
 <div class="form"><div class="body"><h2>${esc(nm(it))}${it.raw?' *':''}</h2><div class="meta"><span>${lang==='ko'?esc(it.en):esc(it.ko)}</span>${it.cook?`<span>${kind(it)}</span>`:''}${it.heat!==undefined?`${heatOf(it.heat)}`:''}</div>
 ${it.d?`<p>${it.d[lang==='ko'?1:lang==='es'?2:0]}</p>`:''}${it.base?`<p class="adv" style="margin-top:8px"><b>${t.comes}:</b> ${it.base.map(b=>esc(nm(ORD.topById(b)))).join(', ')}</p>`:''}
 ${dine&&all.length?coolBox(all):''}${list.length?`<h3>${t.tops}<span id="cnt">${t.upto(cur.tops.length)}</span></h3>${['protein','more','veg'].map(g=>{const a=list.filter(x=>x.g===g);return a.length?`<p style="font-weight:700;margin:12px 0 6px">${t[g]}</p><div class="tops">${a.map(btn).join('')}</div>`:''}).join('')}`:''}
 <label class="f" for="note">${t.note}<textarea id="note" rows="2" maxlength="140" placeholder="${t.noteph}">${esc(cur.note)}</textarea></label>
 ${it.raw||all.some(x=>x.raw)?`<p class="adv">${t.raw}</p>`:''}<p class="adv">${t.allergy}</p><p class="adv">${t.photo}</p></div>
 <div class="act"><span class="qty"><button data-q="-1" aria-label="−">−</button><output id="qo">${cur.qty}</output><button data-q="1" aria-label="+">+</button></span><button class="go" id="add"><span>${cur.i===undefined?t.add:t.save}</span><span id="tot"></span></button></div></div></div>`;
 $('#dlg .body').scrollTop=keep; tot();
}
const tot=()=>{$('#tot').textContent=money(ORD.unit(cur)*cur.qty);$('#qo').textContent=cur.qty};
function tapTop(id){
 const it=ORD.byId(cur.id),had=cur.tops.includes(id); cur.note=$('#note').value;
 cur.tops=had?cur.tops.filter(x=>x!==id):cur.tops.length<D.maxTops?cur.tops.concat(id):cur.tops;
 const off=ORD.sold(store),full=cur.tops.length>=D.maxTops;
 document.querySelectorAll('#dlg [data-top]').forEach(b=>{const on=cur.tops.includes(b.dataset.top);b.setAttribute('aria-pressed',on);b.disabled=!on&&(full||off.includes(b.dataset.top))});
 $('#cnt').textContent=t.upto(cur.tops.length);
 $('#on').innerHTML=cur.tops.map(ART.top).join(''); if(!had&&cur.tops.includes(id))$('#on').lastChild.classList.add('in'); tot();
}
function addLine(){
 cur.note=$('#note').value.trim(); const l={id:cur.id,qty:cur.qty,tops:cur.tops,note:cur.note}, key=x=>JSON.stringify([x.id,[...x.tops].sort(),x.note]);
 if(cur.i!==undefined)cart[cur.i]=l; else{const same=cart.find(x=>key(x)===key(l)); same?same.qty+=l.qty:cart.push(l)}
 $('#dlg').close(); saveCart();
}

let co=null;
function openCheck(){panel=false;co=Object.assign({name:'',phone:'',when:0,cook:'us'},KIOSK?{}:get('me',{}),{when:0,ack:false});drawCheck();if(!$('#dlg').open)$('#dlg').showModal()}
function drawCheck(){
 const T=ORD.totals(cart),noodle=cart.some(l=>ORD.byId(l.id).cook),raw=ORD.hasRaw(cart),press=(k,v,h)=>`<button data-co="${k}" data-v="${v}" aria-pressed="${co[k]==v}"${v==='kit'&&raw?' disabled':''}>${h}</button>`;
 if(raw)co.cook='us';
 $('#dlg').innerHTML=`<button class="x" data-close aria-label="Close">×</button><form class="co" id="cof" novalidate><h2>${t.co}</h2><p>${D.stores.find(s=>s.id===store).name} · ${t[mode]}</p>
 <div class="two"><label class="f" for="cn">${t.name}<input id="cn" maxlength="40" autocomplete="${KIOSK?'off':'name'}" value="${esc(co.name)}"></label>${KIOSK?'':`<label class="f" for="cp">${t.phone}<input id="cp" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" value="${esc(co.phone)}"></label>`}</div>${KIOSK?'':`<p class="adv" style="margin-top:6px">${t.phn}</p>`}
 ${mode==='takeout'&&noodle?`<div class="f">${t.how}</div><div class="pick two">${press('cook','us',`<b>${t.us[0]}</b>${t.us[1]}`)}${press('cook','kit',`<b>${t.kit[0]}</b>${raw?t.kitraw:t.kit[1]}`)}</div>`:''}
 ${KIOSK?'':`<div class="f">${t.when}</div><div class="pick row">${[0,15,30,45,60].map(n=>press('when',n,n?t.min(n):t.asap)).join('')}</div>`}
 <div class="f">${t.pay}</div><div class="pick two"><button type="button" aria-pressed="true"><b>${t.counter[0]}</b>${t.counter[1]}</button><button type="button" disabled><b>${t.card[0]}</b>${t.card[1]}</button></div>
 <div class="sum"><div><span>${t.sub}</span><span>${money(T.sub)}</span></div><div><span>${t.tax}</span><span>${money(T.tax)}</span></div><div class="t"><span>${t.total}</span><span>${money(T.total)}</span></div></div>
 ${selfCook()?`<p class="adv"><b>${t.topPay}</b></p>`:''}${D.live?'':`<p class="adv"><b>${t.nosend}</b></p>`}${selfCook()?`${warnBox()}<label class="ack"><input type="checkbox" id="ack"${co.ack?' checked':''}><span>${D.warn[lang].agree}</span></label>`:''}<p class="err" id="err" role="alert"></p><button class="go">${t.place}</button></form>`;
 $('#dlg').querySelectorAll('[data-co]').forEach(b=>b.type='button');
}
const keepCo=()=>{co.name=$('#cn').value;if($('#cp'))co.phone=$('#cp').value;if($('#ack'))co.ack=$('#ack').checked};
function submit(){
 keepCo(); const err=m=>$('#err').textContent=m, name=co.name.trim(); let ph=co.phone.replace(/\D/g,''); if(ph.length===11&&ph[0]==='1')ph=ph.slice(1);
 if(!name){err(t.eName);return $('#cn').focus()} if(!KIOSK&&ph.length!==10){err(t.ePhone);return $('#cp').focus()}
 if(selfCook()&&!co.ack){err(D.warn[lang].need);return $('#ack').focus()}
 let o; try{o=ORD.place({warned:selfCook()?{ver:D.warn.ver,lang,at:Date.now()}:null,source:KIOSK?'KIOSK':'APP',store,mode,cook:mode==='dine'?'self':co.cook,name,phone:KIOSK?'':ph,when:+co.when,lines:cart})}
 catch(e){return err(e.sold?t.eSold(nm(ORD.byId(e.sold)||ORD.topById(e.sold))):t.eFail)}
 if(!KIOSK){put('me',{name,phone:co.phone,cook:co.cook});put('mine',get('mine',[]).concat(o.id).slice(-30))}
 cart=[];saveCart();$('#dlg').close();location.hash='order/'+o.id;
}

const what=o=>o.lines.map(l=>`${l.qty} × ${esc(nm(ORD.byId(l.id)))}`).join(', ');
function drawOrder(id){
 const o=ORD.get(id); if(!o)return drawOrders(); const seq=['new','making','ready','done'],at=seq.indexOf(o.status);
 const cookable=o.mode==='dine'&&o.lines.some(l=>ORD.byId(l.id).cook);
 $('#main').innerHTML=`<div class="wrap page"><div class="ticket"><div class="l"><h2>${t.thanks}</h2><div class="num">${o.no}</div><p style="font-weight:700">${esc(o.name)} · ${t[o.mode]||''}</p><p>${D.live?(cookable?t.selfmsg:t.outmsg):`<b>${t.nosend}</b>`}</p></div>
 <div class="r">${o.status==='cancelled'?`<h3 style="margin-bottom:20px">${t.st.cancelled}</h3>`:`<ul class="steps">${seq.map((s,i)=>`<li class="${i<at?'on':i===at?'on '+(s==='done'?'':'now'):''}">${t.st[s]}</li>`).join('')}</ul>`}
 <p>${what(o)}</p><div class="sum" style="padding-inline:0"><div class="t"><span>${t.total}</span><span>${money(o.total)}</span></div></div>
 ${cookable?`<p style="margin:0 0 14px;font-weight:700">${t.topPay}</p><a class="go" href="#cook/${o.id}">${t.goCook}</a><p style="height:10px"></p>`:''}<a class="go alt" href="#menu" id="more">${KIOSK?t.another:t.again}</a></div></div></div>`;
}
function drawOrders(){
 const mine=get('mine',[]).map(ORD.get).filter(Boolean).reverse();
 $('#main').innerHTML=`<div class="wrap page"><h1>${t.orders}</h1>${mine.length?`<div class="old">${mine.map(o=>`<article><div style="flex:1 1 260px"><b>${o.no}</b><p>${new Date(o.at).toLocaleString(lang)} · ${money(o.total)}</p><p>${what(o)}</p></div><a class="go" href="#order/${o.id}">${t.st[o.status].split('.')[0]}</a></article>`).join('')}</div>`:`<p style="margin:14px 0 22px">${t.noOrders}</p><a class="go" style="max-width:260px" href="#menu">${t.toMenu}</a>`}</div>`;
}

let ck=null,tick=0; const stopClock=()=>{clearInterval(tick);tick=0};
function drawCook(id){
 const o=id&&ORD.get(id),l=o&&o.lines.find(x=>ORD.byId(x.id).cook),it=l?ORD.byId(l.id):D.items[0];
 ck={it,m:ORD.button(it),extra:0,t0:0};
 $('#main').innerHTML=`<div class="wrap page"><h1>${t.cookT}</h1><p style="max-width:60ch;margin-top:10px">${t.cookP}</p>${warnBox()}<div class="cook"><div class="stage"><div id="pot">${ART.item(it)}</div><div class="clock" id="clock"></div><div class="prog"><i id="pg"></i></div><div class="cue" id="cue" aria-live="assertive"></div></div>
 <div><div class="modes" role="group">${[1,2,3].map(m=>`<button data-m="${m}" aria-pressed="${m===ck.m}">M${m}<small>${t.m[m]} · ${mmss(D.cooker[m].sec)}</small></button>`).join('')}</div><div class="two" style="grid-template-columns:2fr 1fr"><button class="go" id="run">${t.startT}</button><button class="go alt" id="plus">${t.plus}</button></div>
 <ol class="how" style="margin-top:14px">${t.steps.map(s=>`<li><b>${s[0]}</b>${s[1]}</li>`).join('')}</ol></div></div></div>`;
 beat();
}
function cueAt(left,total){ // what the guest should do right now
 const c=D.cooker;
 if(left<=0)return['fin',t.fin+' '+D.warn[lang].done];
 const run=total-left; if(run>=20&&run%c.stir<3)return['hit',t.stirC];
 return['',t.stirS];
}
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function beat(){
 if(!$('#clock'))return stopClock(); $('#run').disabled=$('#plus').disabled=!ck.m; if(!ck.m){$('#clock').textContent='-:--';$('#pg').style.width='0';$('#cue').className='cue';$('#cue').textContent=t.askM;$('#run').textContent=t.startT;return}
 const total=D.cooker[ck.m].sec+ck.extra,left=ck.t0?Math.max(0,total-Math.floor((Date.now()-ck.t0)/1000)):total;
 $('#clock').textContent=mmss(left); $('#pg').style.width=(100-left/total*100)+'%';
 const [k,m]=ck.t0?cueAt(left,total):['',t.ready],q=$('#cue'); q.className='cue '+k; if(q.textContent!==m)q.textContent=m;
 $('#run').textContent=ck.t0&&left?t.stopT:t.startT; if(ck.t0&&!left)stopClock();
}

document.addEventListener('click',ev=>{
 const b=ev.target.closest('button,a'),d=b?b.dataset:{};
 if(panel&&!ev.target.closest('#panel')&&!ev.target.closest('dialog')&&ev.target.id!=='fab'){panel=false;drawPanel();if(!b||b.id!=='fab')return ev.preventDefault()}
 if(!b)return;
 if(d.l){lang=d.l;t=TX[lang];put('lang',lang);route(false)}
 else if(d.mode){mode=d.mode;put('mode',mode);document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));fixCart();$('#mnote').textContent=modeNote();drawPanel()}
 else if(d.cat){if(!$('#c-'+d.cat)){heat='';word='';drawMenu()}pinned=d.cat;$('#c-'+d.cat).scrollIntoView();onscroll()}
 else if(d.heat!==undefined){heat=d.heat;document.querySelectorAll('[data-heat]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawList()}
 else if(d.item)openItem(d.item);
 else if(d.top)tapTop(d.top);
 else if(d.q){cur.qty=Math.min(20,Math.max(1,cur.qty+ +d.q));tot()}
 else if(b.id==='add')addLine();
 else if(d.close!==undefined)$('#dlg').close();
 else if(d.inc){const l=cart[d.inc];l.qty=Math.min(20,l.qty+1);saveCart()}
 else if(d.dec){if(--cart[d.dec].qty<1)cart.splice(d.dec,1);if(!cart.length)panel=false;saveCart()}
 else if(d.edit)openItem(cart[d.edit].id,+d.edit);
 else if(b.id==='check')openCheck();
 else if(d.co){keepCo();co[d.co]=d.v;drawCheck()}
 else if(b.id==='shut'){panel=false;drawPanel()}
 else if(b.id==='fab'){panel=true;drawPanel()}
 else if(d.m){ck.m=+d.m;ck.t0=0;ck.extra=0;stopClock();document.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));beat()}
 else if(b.id==='run'){const on=!!tick;stopClock();ck.t0=on?0:Date.now();if(on)ck.extra=0;else tick=setInterval(beat,250);beat()}
 else if(b.id==='plus'){ck.extra+=D.cooker.plus;if(ck.t0&&!tick)tick=setInterval(beat,250);beat()}
 else if(b.id==='more'&&KIOSK)restart();
 else if(d.start){mode=d.start;$('#kiosk').innerHTML='';location.hash='menu';route()}
});
document.addEventListener('input',e=>{if(e.target.id==='word'){word=e.target.value.trim();drawList()}});
document.addEventListener('change',e=>{if(e.target.id==='store'){store=e.target.value;put('store',store);drawList()}});
document.addEventListener('submit',e=>{e.preventDefault();submit()});
$('#dlg').addEventListener('click',e=>{if(e.target===$('#dlg'))$('#dlg').close()});
addEventListener('hashchange',()=>route());
ORD.on(()=>{const [v,id]=location.hash.slice(1).split('/');if(v==='order')drawOrder(id);else if(v==='orders')drawOrders();else if(view()==='menu'&&$('#list'))drawList()});

function restart(){cart=[];put('cart',cart);heat=word='';panel=false;if($('#dlg').open)$('#dlg').close();
 $('#kiosk').innerHTML=`<div id="start"><div class="plate">${ART.logo()}</div><img src="img/hero.jpg" alt=""><h1>${t.tap}</h1><div class="two"><button class="go" data-start="dine">${t.dine}</button><button class="go alt" data-start="takeout">${t.takeout}</button></div></div>`}
if(KIOSK){let idle; const wake=()=>{clearTimeout(idle);const v=view();idle=setTimeout(()=>{if(!$('#start')&&!tick){location.hash='menu';restart()}else wake()},v==='order'?25000:90000)};
 ['pointerdown','keydown','hashchange'].forEach(e=>addEventListener(e,wake));restart();wake()}
route();
}
