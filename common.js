const C=window.RESTAURANT_CONFIG,$=i=>document.getElementById(i);
try{const extra=JSON.parse(localStorage.getItem('counter-menu')||'[]');if(Array.isArray(extra)&&extra.length)C.menu=[...C.menu,...extra]}catch(e){}
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const base=()=>location.href.split('#')[0].split('?')[0].replace(/[^/]*$/,'');
const emo=c=>/roti|bread|naan/i.test(c)?'🫓':/drink|juice|tea|coffee|lassi/i.test(c)?'🥤':/start|snack/i.test(c)?'🍢':/dessert|sweet/i.test(c)?'🍨':/main|curry|rice/i.test(c)?'🍛':'🍽️';
const toast=t=>{const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2500)};
if(C.bg)document.documentElement.style.setProperty('--bgimg','url("'+C.bg+'")');
document.title=C.name;
