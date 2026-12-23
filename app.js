(function(){
'use strict';
const HANDLE='Cherry_Cake_tash',CH='https://t.me/cherry_cake_uzb/';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T={
ru:{title:'Cherry Cake Tashkent: торты на заказ',uzhint:'',
 back:'Все торты',post:'Этот торт в канале',ownNote:'Фото прикрепите в чате следующим сообщением.',
 ownTile:'Ваш торт? Пришлите своё фото',ownName:'Торт по вашему фото',
 insG:'ваша надпись',insPh:'Например: С днём рождения, Мадина!',s:['С днём рождения!','С юбилеем!','Любимой маме'],sNY:'С Новым годом!',
 wishPh:'Начинка, цвет, возраст, что поменять',today:'сегодня',
 g:['до 10','10–20','20–30','30–50','больше 50','пока не знаю'],w:['Доставка','Самовывоз'],pickD:'Выберите район',
 days:['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'],dsh:['вс','пн','вт','ср','чт','пт','сб'],
 mon:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],msh:['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'],
 dist:['Алмазарский','Бектемирский','Мирабадский','Мирзо-Улугбекский','Сергелийский','Учтепинский','Чиланзарский','Шайхантахурский','Юнусабадский','Яккасарайский','Янгихаётский','Яшнабадский'],
 distF:d=>d+' район',copied:'Скопировано',
 m:{hi:'Здравствуйте! Хочу заказать торт.',hiSet:'Здравствуйте! Хочу сделать заказ.',cake:'Торт',post:'Фото',own:'Торт: по моему фото, пришлю его следующим сообщением',when:'Когда',g:'Гостей',ins:'Надпись',noins:'без надписи',del:'Доставка',pick:'Самовывоз: подскажите, пожалуйста, откуда можно забрать',wish:'Пожелания',q:'Сколько будет стоить и успеете ли к этой дате?',tbd:'не указано'},
 left:n=>{const a=n%10,b=n%100;const w=a==1&&b!=11?'день':a>1&&a<5&&(b<12||b>14)?'дня':'дней';return `До Нового года ${n} ${w}.`}},
uz:{title:'Cherry Cake Tashkent: buyurtma tortlar',
 skip:'Tortlarga o‘tish',langAria:'Til',h1:'Rasmdagi istalgan tortni takrorlaymiz',lead:'Tokchamizdan tort tanlang yoki o‘z rasmingizni yuboring. Butun Toshkent bo‘ylab yetkazib beramiz.',
 pick:'Tort tanlash',own:'O‘z rasmim bor',tabsAria:'Bayram turi',more:'Yana ko‘rsatish',
 flH:'To‘g‘ri gullar yeyiladi',flP:'Bu tortdagi pionlarni yesa bo‘ladi. Belgiya shokoladidan atirgullar ham yasaymiz.',flB:'Shunday tort xohlayman',
 infH:'Buyurtmadan oldin',i1t:'Narx',i1:'Kanalda narx ko‘rsatilmagan. Buyurtmangizga javoban yozamiz.',i2t:'Yetkazib berish',i2:'Toshkentning istalgan joyiga. Narxini chatda so‘rang.',i3t:'Eskiz',i3:'Rasmdagi tortni takrorlaymiz yoki sizning chizmangiz bo‘yicha yasaymiz. Rang va yozuvni bayramga moslaymiz.',
 fChat:'@Cherry_Cake_tash ga yozish',fChan:'Yangi tortlar kanali',
 demo:'Bu Cherry Cake Tashkent uchun tayyorlangan saytning demo-versiyasi. Rasmiy sayt emas. Rasmlar @cherry_cake_uzb kanalidan olingan.',
 back:'Barcha tortlar',post:'Bu tort kanalda',ownNote:'Rasmni chatda keyingi xabar bilan yuboring.',
 ownTile:'O‘z tortingizmi? Rasmini yuboring',ownName:'Sizning rasmingizdagi tort',
 insL:'Yozuv',insG:'sizning yozuvingiz',insPh:'Masalan: Tug‘ilgan kuning bilan, Madina!',s:['Tug‘ilgan kuning bilan!','Yubileyingiz bilan!','Mehribon onamga'],sNY:'Yangi yil muborak!',
 dateL:'Tort qachon kerak',other:'Boshqa sana',errDate:'Sanani tanlang',gL:'Nechta mehmon',errG:'Mehmonlar sonini belgilang',wL:'Qanday olasiz',dL:'Yetkazib berish tumani',errW:'Yetkazib berish yoki olib ketishni tanlang',errD:'Tumanni tanlang',
 wishL:'Istaklar',wishPh:'Nachinka, rang, yosh, nimani o‘zgartirish',msgL:'Sizning xabaringiz',copy:'Matnni nusxalash',priv:'Biz hech narsani saqlamaymiz: ma’lumotlar faqat shu xabarga tushadi.',send:'Telegramga yuborish',
 g:['10 gacha','10–20','20–30','30–50','50 dan ko‘p','hali bilmayman'],w:['Yetkazib berish','Olib ketish'],pickD:'Tumanni tanlang',
 days:['yakshanba','dushanba','seshanba','chorshanba','payshanba','juma','shanba'],dsh:['yak','du','se','chor','pay','ju','sha'],
 mon:['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],msh:['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'],
 dist:['Olmazor','Bektemir','Mirobod','Mirzo Ulug‘bek','Sergeli','Uchtepa','Chilonzor','Shayxontohur','Yunusobod','Yakkasaroy','Yangihayot','Yashnobod'],
 distF:d=>d+' tumani',copied:'Nusxalandi',
 m:{hi:'Assalomu alaykum! Tort buyurtma qilmoqchiman.',hiSet:'Assalomu alaykum! Buyurtma bermoqchiman.',cake:'Tort',post:'Rasm',own:'Tort: o‘z rasmim bo‘yicha, rasmni keyingi xabarda yuboraman',when:'Qachon',g:'Mehmonlar',ins:'Yozuv',noins:'yozuvsiz',del:'Yetkazib berish',pick:'Olib ketish: iltimos, qayerdan olsa bo‘lishini ayting',wish:'Istaklar',q:'Narxi qancha bo‘ladi va shu sanaga ulgurasizmi?',tbd:'ko‘rsatilmagan'},
 left:n=>`Yangi yilgacha ${n} kun qoldi.`}};
// русские строки берём из разметки, чтобы не держать их дважды
$$('[data-t]').forEach(e=>{if(!(e.dataset.t in T.ru))T.ru[e.dataset.t]=e.textContent});
$$('[data-a]').forEach(e=>{T.ru[e.dataset.a]=e.getAttribute('aria-label')});

const now=new Date(),M=now.getMonth(),D=now.getDate();
const NY=M===11||(M===0&&D<=6);            // новогодняя витрина: 1 декабря – 6 января
const day0=new Date(now.getFullYear(),M,D);
const daysLeft=M===11?Math.round((new Date(now.getFullYear()+1,0,1)-day0)/864e5):0;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const byId=Object.fromEntries(CAKES.map(c=>[c[0],c]));
const order=NY?['ny','all','kids','baby','her','him','wed','berry','set','corp']:['all','kids','baby','her','him','wed','berry','set','corp','ny'];
const HERO=NY?[3903,3730,7600,7519,7547,3404]:[7600,4487,7519,7183,7547,3404];

let lang='ru';try{lang=localStorage.getItem('cc-lang')==='uz'?'uz':'ru'}catch(e){}
let cat=order[0],shown=11;
const o={id:null,ins:'',own:false,date:null,g:null,way:null,dist:null,wish:''};
const t=k=>T[lang][k];
const nm=c=>c[lang==='ru'?2:3];
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');

function pic(id,sizes,alt,eager){
 const d=DIM[id];
 return `<img src="img/${id}-s.webp" srcset="img/${id}-s.webp ${d[2]}w, img/${id}.webp ${d[0]}w" sizes="${sizes}" width="${d[2]}" height="${d[3]}" alt="${esc(alt)}"${eager?'':' loading="lazy"'} decoding="async">`;
}
function list(k){
 if(k!=='all'){const f=CAKES.filter(c=>c[1].split(' ').includes(k)),m=c=>c[1].split(' ')[0]===k;return[...f.filter(m),...f.filter(c=>!m(c))]}
 // «Все»: по одному торту из каждой категории по кругу
 const q=order.filter(x=>x!=='all'&&(NY||x!=='ny')).concat(NY?[]:['ny']).map(x=>CAKES.filter(c=>c[1].split(' ')[0]===x)),r=[];
 while(q.some(a=>a.length))q.forEach(a=>a.length&&r.push(a.shift()));
 return r;
}
const GHOST=$('#o-ghost').outerHTML.replace(' id="o-ghost"','').replace('class="ghost"','');

function drawHero(){
 const h=[66,100,80,70,84,96];
 $('#lineup').innerHTML=HERO.map((id,i)=>{const d=DIM[id];
  return `<button type="button" class="foot" data-cake="${id}" aria-label="${esc(nm(byId[id]))}">${pic(id,Math.round(d[0]/d[1]*(innerWidth>899?460:300)*h[i]/100)+'px','',i<3).replace('<img ',`<img style="height:${h[i]}%" `)}</button>`}).join('');
 $$('#lineup button').forEach((b,i)=>{b.style.height=`calc(${h[i]}% - 12px)`;b.firstChild.style.height='100%'});
}
function drawTabs(){
 $('#tabs').innerHTML=order.map(k=>`<button type="button" data-cat="${k}" aria-pressed="${k===cat}">${CATS[k][lang]}</button>`).join('');
}
function drawGrid(){
 const L=list(cat),part=L.slice(0,shown),c=CATS[cat];
 $('#katalog').style.setProperty('--wall',c.wall);
 $('#cat-h').textContent=cat==='all'?(lang==='ru'?'Все торты':'Barcha tortlar'):c[lang];
 $('#cat-d').textContent=(cat==='ny'&&daysLeft?t('left')(daysLeft)+' ':'')+c['d'+lang];
 const cells=part.map(k=>`<button type="button" class="cell" data-cake="${k[0]}"><span class="pic"><span class="foot">${pic(k[0],'(min-width:900px) 24vw, (min-width:620px) 32vw, 47vw',nm(k))}</span></span><span class="name">${esc(nm(k))}</span></button>`);
 cells.splice(Math.min(3,cells.length),0,`<button type="button" class="cell own" data-own><span class="pic"><span>${GHOST}</span></span><span class="name">${esc(t('ownTile'))}</span></button>`);
 const g=$('#grid');g.innerHTML=cells.join('');fill();
 $('#more').parentNode.hidden=L.length<=shown;
}
function fill(){
 const g=$('#grid');g.querySelectorAll('.fill').forEach(e=>e.remove());
 const cols=getComputedStyle(g).gridTemplateColumns.split(' ').length,n=(cols-g.children.length%cols)%cols;
 for(let i=0;i<n;i++)g.insertAdjacentHTML('beforeend','<div class="cell fill" aria-hidden="true"><span class="pic"></span></div>');
}
addEventListener('resize',fill);

/* ---------- заказ ---------- */
const dlg=$('#order'),img=$('#o-img');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fromIso=s=>{const a=s.split('-');return new Date(+a[0],a[1]-1,+a[2])};
function fmt(s){const d=fromIso(s);return lang==='ru'?`${d.getDate()} ${t('mon')[d.getMonth()]}, ${t('days')[d.getDay()]}`:`${d.getDate()}-${t('mon')[d.getMonth()]}, ${t('days')[d.getDay()]}`}
function message(){
 const m=t('m'),c=byId[o.id],set=c&&c[1]==='set',a=[set?m.hiSet:m.hi,''];
 if(c){a.push(`${m.cake}: ${nm(c)}`,`${m.post}: ${CH}${c[0]}`)}else a.push(m.own);
 if(set)a[2]=nm(c);
 a.push(`${m.when}: ${o.date?fmt(o.date):m.tbd}`);
 a.push(`${m.g}: ${o.g!=null?t('g')[o.g]:m.tbd}`);
 a.push(`${m.ins}: ${o.ins.trim()?'«'+o.ins.trim()+'»':m.noins}`);
 a.push(o.way===1?m.pick:`${m.del}: ${o.dist!=null?t('distF')(t('dist')[o.dist]):m.tbd}`);
 if(o.wish.trim())a.push(`${m.wish}: ${o.wish.trim()}`);
 a.push('',m.q);
 return a.join('\n');
}
const link=()=>`https://t.me/${HANDLE}?text=${encodeURIComponent(message())}`;
function sync(){$('#msg').textContent=message();$('#send').href=link()}
function piping(){
 const s=o.ins.trim(),els=$$('.ins');
 els.forEach((e,i)=>{e.firstElementChild.textContent=s||(i?t('insG'):'');e.style.fontSize='30px'});
 els[1].style.opacity=s?1:.38;
 if(!dlg.open)return;
 const w=els[1].getComputedTextLength();if(!w)return;
 const f=Math.max(12,Math.min(30,30*330/w));
 els.forEach(e=>e.style.fontSize=f+'px');
}
function drawOrder(){
 const c=byId[o.id];
 $('#o-name').textContent=c?nm(c):t('ownName');
 $('#o-post').hidden=!c;$('#o-ownnote').hidden=!!c;
 if(c)$('#o-post').href=CH+c[0];
 img.hidden=!c;$('#o-ghost').style.display=c?'none':'';
 if(c)img.alt=nm(c);
 $('#ins').placeholder=t('insPh');$('#ins').value=o.ins;$('#wish').placeholder=t('wishPh');$('#wish').value=o.wish;
 $('#sugg').innerHTML=[...(NY?[t('sNY')]:[]),...t('s')].map(s=>`<button type="button">${s}</button>`).join('');
 let h='',inStrip=false;
 for(let i=1;i<=14;i++){const d=new Date(day0);d.setDate(D+i);const v=iso(d);if(v===o.date)inStrip=true;
  h+=`<button type="button" data-d="${v}" aria-pressed="${v===o.date}" aria-label="${fmt(v)}">${t('dsh')[d.getDay()]}<b>${d.getDate()}</b>${t('msh')[d.getMonth()]}</button>`}
 const keep=$('#days').scrollLeft;$('#days').innerHTML=h;$('#days').scrollLeft=keep;
 const di=$('#date');di.min=iso(day0);di.value=o.date&&!inStrip?o.date:'';di.setAttribute('aria-label',t('other'));
 $('.other').classList.toggle('on',!!o.date&&!inStrip);
 $('#guests').innerHTML=t('g').map((x,i)=>`<button type="button" data-g="${i}" aria-pressed="${i===o.g}">${x}</button>`).join('');
 $('#way').innerHTML=t('w').map((x,i)=>`<button type="button" data-w="${i}" aria-pressed="${i===o.way}">${x}</button>`).join('');
 $('#dwrap').hidden=o.way!==0;
 $('#district').innerHTML=`<option value="">${t('pickD')}</option>`+t('dist').map((x,i)=>`<option value="${i}"${i===o.dist?' selected':''}>${x}</option>`).join('');
 sync();piping();
}
function press(box,b){box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}
// пока клиент не написал своё, надпись подсказывает категория торта
function hint(){
 if(o.own)return;const k=byId[o.id]?byId[o.id][1].split(' ')[0]:NY?'ny':'all';
 o.ins=k==='ny'?t('sNY'):/wed|corp|set/.test(k)?'':t('s')[0];
}
function show(id){
 o.id=id;const c=byId[id];hint();
 const w=c?CATS[c[1].split(' ').includes(cat)?cat:c[1].split(' ')[0]].wall:CATS.all.wall;
 dlg.style.setProperty('--wall',w);bar(w);
 if(c){img.width=DIM[id][0];img.height=DIM[id][1];img.src=`img/${id}-s.webp`;const big=new Image;big.onload=()=>{if(o.id===id)img.src=big.src};big.src=`img/${id}.webp`}
 else img.removeAttribute('src');
 $$('.bad,.bad2').forEach(e=>e.classList.remove('bad','bad2'));
 if(!dlg.open)dlg.showModal();
 document.documentElement.classList.add('lock');
 dlg.scrollTop=0;$('#form').scrollTop=0;
 drawOrder();if(document.fonts)document.fonts.ready.then(piping);
 $('#o-name').focus({preventScroll:true});
 if(tg)try{tg.BackButton.show()}catch(e){}
}
function hide(){
 if(!dlg.open)return;dlg.close();document.documentElement.classList.remove('lock');bar(CATS.all.wall);
 if(tg)try{tg.BackButton.hide()}catch(e){}
}
function morph(from,fn,to){
 if(!document.startViewTransition||calm)return fn();
 if(from)from.style.viewTransitionName='cake';
 const v=document.startViewTransition(async()=>{if(from)from.style.viewTransitionName='';fn();const e=to&&to();if(e){e.style.viewTransitionName='cake';if(e.decode)try{await e.decode()}catch(x){}}});
 v.finished.finally(()=>{const e=to&&to();if(e)e.style.viewTransitionName=''});
}
let opener=null,pushed=false;
const param=()=>{const m=/[?&]cake=(own|\d+)/.exec(location.search);return m&&(m[1]==='own'||byId[m[1]])?(m[1]==='own'?'own':+m[1]):null};
function open(id,from){
 opener=from||null;
 history.pushState({cake:id},'','?cake='+id+location.hash);pushed=true;
 const im=from&&from.querySelector('img');
 morph(im,()=>show(id),()=>id==='own'?null:img);
}
function close(){if(pushed)history.back();else{history.replaceState(null,'',location.pathname+location.hash);sync2()}}
function sync2(){
 const p=param();
 if(p!=null)return show(p);
 if(!dlg.open)return;
 pushed=false;
 const back=opener&&opener.isConnected&&opener.querySelector('img');
 morph(o.id==='own'?null:img,hide,()=>back);
 if(opener&&opener.isConnected)opener.focus({preventScroll:true});
}
addEventListener('popstate',sync2);
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
$('#o-close').onclick=close;

document.addEventListener('click',e=>{
 const c=e.target.closest('[data-cake]');if(c)return open(+c.dataset.cake,c);
 const w=e.target.closest('[data-own]');if(w)return open('own',w);
 const k=e.target.closest('[data-cat]');if(k)return pick(k.dataset.cat,k);
 const l=e.target.closest('[data-lang]');if(l)return setLang(l.dataset.lang);
 const a=e.target.closest('a[data-tg]');if(a&&tg&&tg.openTelegramLink){e.preventDefault();tg.openTelegramLink(a.href)}
});
function pick(k,b){
 cat=k;shown=11;press($('#tabs'),b);drawGrid();
 b.scrollIntoView({inline:'center',block:'nearest',behavior:calm?'auto':'smooth'});
 const s=$('#katalog'),y=s.getBoundingClientRect().top;if(y<0)scrollTo({top:scrollY+y,behavior:'instant'});
}
$('#more').onclick=()=>{const n=$('#grid').querySelectorAll('.cell:not(.fill)').length;shown+=12;drawGrid();const f=$('#grid').children[n];if(f)f.focus({preventScroll:true})};

$('#ins').oninput=e=>{o.own=true;o.ins=e.target.value;piping();sync()};
$('#ins').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
$('#sugg').onclick=e=>{if(e.target.tagName==='BUTTON'){o.own=true;o.ins=$('#ins').value=e.target.textContent;piping();sync()}};
$('#wish').oninput=e=>{o.wish=e.target.value;sync()};
$('#days').onclick=e=>{const b=e.target.closest('button');if(!b)return;o.date=b.dataset.d;press($('#days'),b);$('#date').value='';$('.other').classList.remove('on');$('#f-date').classList.remove('bad');sync()};
$('#date').onchange=e=>{if(!e.target.value||e.target.value<iso(day0)){e.target.value='';return}o.date=e.target.value;press($('#days'),null);$('.other').classList.add('on');$('#f-date').classList.remove('bad');sync()};
$('#guests').onclick=e=>{const b=e.target.closest('button');if(!b)return;o.g=+b.dataset.g;press($('#guests'),b);$('#f-guests').classList.remove('bad');sync()};
$('#way').onclick=e=>{const b=e.target.closest('button');if(!b)return;o.way=+b.dataset.w;press($('#way'),b);$('#dwrap').hidden=o.way!==0;$('#f-way').classList.remove('bad','bad2');sync()};
$('#district').onchange=e=>{o.dist=e.target.value===''?null:+e.target.value;$('#f-way').classList.remove('bad2');sync()};
$('#form').onsubmit=e=>e.preventDefault();
$('#send').onclick=e=>{
 const bad=[];
 if(!o.date){$('#f-date').classList.add('bad');bad.push('#f-date')}
 if(o.g==null){$('#f-guests').classList.add('bad');bad.push('#f-guests')}
 if(o.way==null){$('#f-way').classList.add('bad');bad.push('#f-way')}
 else if(o.way===0&&o.dist==null){$('#f-way').classList.add('bad2');bad.push('#f-way')}
 if(bad.length){e.preventDefault();const f=$(bad[0]);f.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});const x=[...f.querySelectorAll('.err')].find(n=>n.offsetParent);$('#live').textContent=x?x.textContent:'';return}
 sync();
 if(tg&&tg.openTelegramLink){e.preventDefault();tg.openTelegramLink(link())}
};
$('#copy').onclick=async()=>{
 const s=message();let ok=false;
 try{await navigator.clipboard.writeText(s);ok=true}catch(x){
  const a=document.createElement('textarea');a.value=s;dlg.append(a);a.select();try{ok=document.execCommand('copy')}catch(y){}a.remove()}
 if(ok){$('#copy').textContent=t('copied');$('#live').textContent=t('copied');setTimeout(()=>$('#copy').textContent=t('copy'),1800)}
};

function setLang(l){
 const old=T[lang];
 // подсказка надписи следует за языком, введённый текст не трогаем
 const i=[old.sNY,...old.s].indexOf(o.ins);lang=l;if(i>=0)o.ins=[t('sNY'),...t('s')][i];if(o.id!=null)hint();
 try{localStorage.setItem('cc-lang',l)}catch(e){}
 document.documentElement.lang=l;document.title=t('title');
 $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $$('[data-a]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.a)));
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
 $('#fl-img').alt=nm(byId[7500]);
 drawHero();drawTabs();drawGrid();if(dlg.open)drawOrder();
}

/* ---------- Telegram Mini App ---------- */
let tg=null;
function bar(c){
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=c;
 if(tg)try{tg.setHeaderColor(c);tg.setBackgroundColor(c)}catch(e){}
}
function initTg(){
 const w=window.Telegram&&window.Telegram.WebApp;
 if(!w||!(w.initData||(w.platform&&w.platform!=='unknown')))return;
 tg=w;
 try{w.ready();w.expand()}catch(e){}
 try{if(w.disableVerticalSwipes)w.disableVerticalSwipes()}catch(e){}
 try{w.BackButton.onClick(close);if(dlg.open)w.BackButton.show()}catch(e){}
 bar(CATS.all.wall);
 const p=w.initDataUnsafe&&w.initDataUnsafe.start_param;
 if(p&&byId[p]&&!dlg.open)open(+p);
}
const ts=document.querySelector('script[src*="telegram-web-app"]');
if(window.Telegram)initTg();else ts.addEventListener('load',initTg);

setLang(lang);
if(param()!=null){show(param())}
})();
