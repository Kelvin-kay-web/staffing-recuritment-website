const $=s=>document.querySelector(s);
const ic=n=>`<i data-lucide="${n}" aria-hidden="true"></i>`;
const icons=()=>window.lucide&&lucide.createIcons();
const CATS=['Technology','Sales','Finance','Hospitality','Driving','Health','Construction','Customer service'];
const param=k=>new URLSearchParams(location.search).get(k);
const wa=(n,t)=>'https://wa.me/'+String(n||cfg.applyWhatsapp||cfg.whatsapp||cfg.phone||'0244448527').replace(/\D/g,'').replace(/^0/,'233')+'?text='+encodeURIComponent(t);
const posted=j=>j.created?.toDate?.();
const flyer=j=>String(j.flyer||'').startsWith('data:image/')?esc(j.flyer):'';
const low=s=>String(s||'').trim().toLowerCase();
const matches=(j,q)=>{const words=low([j.title,j.category,j.location,j.company,j.type,j.description].join(' ')).split(/[^a-z0-9]+/);return low(q).split(/[^a-z0-9]+/).every(w=>words.some(x=>x.startsWith(w)))};
const card=j=>`<article class="job">${flyer(j)?`<img class="thumb" src="${flyer(j)}" alt="Flyer for ${esc(j.title)}">`:`<span class="badge">${ic('briefcase')}</span>`}<h3><a href="job.html?id=${esc(j.id)}">${esc(j.title)}</a></h3>${j.company?`<p>${ic('building-2')} ${esc(j.company)}</p>`:''}<p class="meta">${ic('map-pin')} ${esc(j.location)} ${ic('tag')} ${esc(j.category)} ${ic('clock')} ${esc(j.type)}${posted(j)?' '+ic('calendar')+' '+posted(j).toLocaleDateString('en-GB'):''}</p><a class="btn" href="job.html?id=${esc(j.id)}">${ic('arrow-right')} View and apply</a> <a class="btn green" target="_blank" rel="noopener" href="${wa(j.whatsapp,'Hello, I want to apply for the '+j.title+' job. I am attaching my CV.')}">${ic('message-circle')} WhatsApp CV</a></article>`;
const search=v=>{if(window.GO){window.Q=v;GO('careers')}else location.href='careers.html?q='+encodeURIComponent(v)};
if($('#hs')){const run=()=>search($('#hq').value.trim());$('#hs').onclick=run;$('#hq').onkeydown=e=>{if(e.key==='Enter')run()};document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>search(b.dataset.q))}
let cfg={};
window.render=async()=>{
try{cfg=await API.settings()}catch{}
if(!$('#featured,#jobList,#jobDetail,#applyForm'))return icons();
let jobs;try{jobs=await API.publicJobs()}catch{const el=$('#featured,#jobList,#jobDetail');if(el)el.textContent='Jobs could not be loaded. Please try again later.';return}
const today=new Date().toISOString().slice(0,10);
jobs=jobs.filter(j=>!j.deadline||j.deadline>=today).sort((a,b)=>(posted(b)||0)-(posted(a)||0));window.JOBS=jobs;
const cats=[...new Map([...CATS,...jobs.map(j=>j.category).filter(Boolean)].map(c=>[low(c),c.trim()])).values()];
if($('#featured')){$('#featured').innerHTML=jobs.slice(0,6).map(card).join('')||'<p>No jobs are open right now. Please check again soon.</p>';
document.querySelectorAll('[data-q]').forEach(b=>b.querySelector('span').textContent=`${b.dataset.q} (${jobs.filter(j=>low(j.category)===low(b.dataset.q)).length})`);
$('#hq').setAttribute('list','terms');$('#hq').insertAdjacentHTML('afterend','<datalist id="terms">'+[...new Set([...cats,...jobs.map(j=>j.title)])].map(v=>`<option value="${esc(v)}">`).join('')+'</datalist>')}
if($('#jobList')){if(!$('#cat')){$('#type').insertAdjacentHTML('beforebegin','<select id="cat" aria-label="Category"></select>');$('#jobList').insertAdjacentHTML('beforebegin','<p id="count" role="status"></p>')}
$('#cat').innerHTML='<option value="">All categories</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join('');
const start=(window.GO?window.Q:param('q'))||'';window.Q='';const known=cats.find(c=>low(c)===low(start));
$('#cat').value=known||'';$('#q').value=known?'':start;
const draw=()=>{const c=low($('#cat').value),t=$('#type').value,r=jobs.filter(j=>matches(j,$('#q').value)&&(!c||low(j.category)===c)&&(!t||j.type===t));
$('#count').textContent=r.length+(r.length===1?' job':' jobs')+' found';
$('#jobList').innerHTML=r.map(card).join('')||'<p>No jobs match your search yet. Try another word or category.</p>';icons()};
$('#q').oninput=$('#cat').onchange=$('#type').onchange=draw;draw()}
if($('#jobDetail')){const j=jobs.find(j=>j.id===(window.GO?window.JOB:param('id')));
$('#jobDetail').innerHTML=j?`<h1>${esc(j.title)}</h1>${j.company?`<p>${ic('building-2')} <b>${esc(j.company)}</b></p>`:''}<p class="meta">${ic('map-pin')} ${esc(j.location)} ${ic('clock')} ${esc(j.type)}${j.deadline?' '+ic('calendar')+' Apply by '+esc(j.deadline):''}</p>${flyer(j)?`<img class="flyer" src="${flyer(j)}" alt="Flyer for ${esc(j.title)}">`:''}`+['description','responsibilities','requirements'].filter(k=>j[k]).map(k=>`<h2>${k[0].toUpperCase()+k.slice(1)}</h2><p class="pre">${esc(j[k])}</p>`).join('')+`<a class="btn" id="go" href="apply.html">${ic('file-text')} Apply now</a> <a class="btn green" target="_blank" rel="noopener" href="${wa(j.whatsapp||cfg.applyWhatsapp,'Hello, I want to apply for the '+j.title+' job on Special Healthcare Ghana Ltd. I am attaching my CV.')}">${ic('message-circle')} WhatsApp the company</a>`:'<p>This job is no longer open.</p>';
if(j){$('#go').addEventListener('click',()=>{window.PICK=j.title;try{sessionStorage.job=j.title}catch{}});
if(!window.GO){document.title=j.title+' | Special Healthcare Ghana Ltd';
if(j.company&&posted(j)){const s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'JobPosting',title:j.title,description:[j.description,j.responsibilities,j.requirements].filter(Boolean).join('\n'),datePosted:posted(j).toISOString().slice(0,10),validThrough:j.deadline||undefined,employmentType:{'Full-time':'FULL_TIME','Part-time':'PART_TIME','Contract':'CONTRACTOR'}[j.type],hiringOrganization:{'@type':'Organization',name:j.company},jobLocation:{'@type':'Place',address:{'@type':'PostalAddress',addressLocality:j.location,addressCountry:'GH'}}});document.head.append(s)}}}}
if($('#applyForm'))try{$('#applyForm').job.value=window.PICK||sessionStorage.job||''}catch{}
icons()};
[['applyForm','applications'],['hireForm','Hire staff'],['contactForm','Contact']].forEach(([id,kind])=>{const f=document.getElementById(id);if(!f)return;f.onsubmit=async e=>{e.preventDefault();
const out=f.querySelector('[role=status]'),btn=f.querySelector('button'),d=Object.fromEntries(new FormData(f));btn.disabled=true;out.textContent='Sending…';
if(id==='applyForm'){const job=(window.JOBS||[]).find(j=>j.title===d.job);try{await API.add('applications',{...d,status:'New'})}catch{}
out.innerHTML=`One more step: open WhatsApp, attach your CV and press send.<br><a class="btn green" target="_blank" rel="noopener" href="${wa(job?.whatsapp||cfg.applyWhatsapp,'Job application\n'+Object.entries(d).map(([k,v])=>k+': '+v).join('\n')+'\n\nI am attaching my CV.')}">Send CV on WhatsApp</a>`}
else try{await API.add('enquiries',{...d,kind,status:'New'});f.reset();out.textContent='Sent. We have received your details.'}catch{out.textContent='Not sent. Please call 024 444 8527.'}
btn.disabled=false}});
render();
