const C=window.RESTAURANT_CONFIG,$=i=>document.getElementById(i);
try{const extra=JSON.parse(localStorage.getItem('counter-menu')||'[]');if(Array.isArray(extra)&&extra.length)C.menu=[...C.menu,...extra.map(m=>({...m,_counterLocal:true}))]}catch(e){}
window.addEventListener('storage',e=>{if(e.key!='counter-menu')return;try{const extra=JSON.parse(e.newValue||'[]');if(Array.isArray(extra)){C.menu=C.menu.filter(m=>!m._counterLocal);extra.forEach(m=>C.menu.push({...m,_counterLocal:true}))}}catch(err){}window.dispatchEvent(new CustomEvent('counter-menu-updated'))});
if('BroadcastChannel' in window){window.counterMenuChannel=new BroadcastChannel('restaurant-counter-menu');window.counterMenuChannel.onmessage=e=>{if(!e.data||e.data.type!='menu-updated')return;const extra=Array.isArray(e.data.items)?e.data.items:[];localStorage.setItem('counter-menu',JSON.stringify(extra));C.menu=C.menu.filter(m=>!m._counterLocal);extra.forEach(m=>C.menu.push({...m,_counterLocal:true}));window.dispatchEvent(new CustomEvent('counter-menu-updated'))}}
if(/index\.html$|index\.html\?/.test(location.pathname+location.search)){let menuPoll=localStorage.getItem('counter-menu')||'';setInterval(()=>{const raw=localStorage.getItem('counter-menu')||'';if(raw==menuPoll)return;menuPoll=raw;try{const extra=JSON.parse(raw||'[]');if(Array.isArray(extra)){C.menu=C.menu.filter(m=>!m._counterLocal);extra.forEach(m=>C.menu.push({...m,_counterLocal:true}))}}catch(e){return}window.dispatchEvent(new CustomEvent('counter-menu-updated'))},1500)}
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const base=()=>location.href.split('#')[0].split('?')[0].replace(/[^/]*$/,'');
const emo=c=>/roti|bread|naan/i.test(c)?'🫓':/drink|juice|tea|coffee|lassi/i.test(c)?'🥤':/start|snack/i.test(c)?'🍢':/dessert|sweet/i.test(c)?'🍨':/main|curry|rice/i.test(c)?'🍛':'🍽️';
const toast=t=>{const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2500)};
if(C.bg)document.documentElement.style.setProperty('--bgimg','url("'+C.bg+'")');
document.title=C.name;
