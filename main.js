window.esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const menu=document.getElementById('menu'),nav=document.querySelector('nav');
if(menu)menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
const done=()=>document.getElementById('loader')?.remove();
const brand=s=>{const all=q=>document.querySelectorAll(q);
if(document.querySelector('.dash,#loginForm'))return;
 s={phone:'024 444 8527',whatsapp:'0244448527',applyWhatsapp:'0244448527',...s};
const set=(el,v)=>{if(el&&v)el.textContent=v};
set(document.querySelector('.hero h1'),s.headline);set(document.querySelector('.hero p'),s.intro);
all('main h3').forEach(h=>{if(h.textContent.includes('Our mission'))set(h.nextElementSibling,s.mission);if(h.textContent.includes('Our vision'))set(h.nextElementSibling,s.vision)});
const a=[...all('main h1')].find(h=>h.textContent.startsWith('About'));if(a&&s.about){set(a.nextElementSibling,s.about);a.nextElementSibling.nextElementSibling?.remove()}
if(s.phone){const n=String(s.whatsapp||s.phone).replace(/\D/g,'').replace(/^0/,'233');all('a[href^="tel:"]').forEach(x=>x.href='tel:'+s.phone);all('a[href^="https://wa.me/"]').forEach(x=>x.href='https://wa.me/'+n)}
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t;t=w.nextNode();){if(t.parentNode.closest('script,style'))continue;if(s.phone&&t.data.includes('024 444 8527'))t.data=t.data.replaceAll('024 444 8527','024 444 8527')}
const f=document.querySelector('.f-contact');[s.email,s.address].filter(Boolean).forEach(v=>f?.append(document.createElement('br'),v))};
setTimeout(done,4000);API.settings().then(brand).catch(()=>{}).finally(()=>setTimeout(done,500));
window.lucide&&lucide.createIcons();
