(()=>{const $=s=>document.querySelector(s);let tab='Overview',data={},edit=null,q='',st='',pic='',note='',uname='';
const CATS=['Technology','Sales','Finance','Hospitality','Driving','Health','Construction','Customer service'];
const ic=n=>`<i data-lucide="${n}" aria-hidden="true"></i>`;
const go=p=>window.GO?GO(p):location.href=p+'.html';
const shrink=(f,png)=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const i=new Image();i.onerror=no;i.onload=()=>{const k=Math.min(1,(png?400:1000)/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const x=c.getContext('2d');if(!png){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(i,0,0,c.width,c.height);let n=.85,u=c.toDataURL(png?'image/png':'image/jpeg',n);while(u.length>600000&&n>.3)u=c.toDataURL('image/jpeg',n-=.1);u.length<900000?ok(u):no()};i.src=r.result};r.readAsDataURL(f)});
const lf=$('#loginForm');if(lf)lf.onsubmit=async e=>{e.preventDefault();const out=lf.querySelector('[role=status]');
if(window.FIREBASE?.apiKey==='YOUR_API_KEY'){out.textContent='Firebase is not configured yet. The public website and demo data remain available.';return}
try{await API.login(lf.username.value,lf.password.value);go('dashboard')}catch{out.textContent='Username or password is incorrect.'}};
if(!$('#dash'))return;
const load=async()=>{try{for(const c of ['jobs','applications','enquiries'])data[c]=await API.list(c);data.settings=await API.settings();uname=await API.username();draw()}catch(e){console.error(e);$('#dash').textContent='Could not load data. Check your connection, Firestore rules and admin access.'}};
window.ADMIN=()=>API.onAdmin(ok=>ok?load():go('login'));
const opts=(a,v)=>a.map(o=>`<option${o===v?' selected':''}>${o}</option>`).join('');
const btn=(a,id,t,i,c='')=>`<button type="button" class="${c}" data-a="${a}" data-id="${esc(id)}">${ic(i)} <span>${t}</span></button>`;
const field=(k,label,v,extra='',c='')=>`<label class="${c}">${label}<input name="${k}" value="${esc(v)}" ${extra}></label>`;
const area=(k,label,v,extra='')=>`<label class="wide">${label}<textarea name="${k}" rows="4" ${extra}>${esc(v)}</textarea></label>`;
const drop=()=>`<div class="drop">${pic?`<img src="${esc(pic)}" alt="Flyer preview"><p>Tap to change</p>`:`${ic('image-plus')}<p><b>Tap to upload a flyer</b><br>JPG or PNG</p>`}<input type="file" id="pic" accept="image/*" aria-label="Upload job flyer"></div>${pic?btn('nopic','','Remove flyer','x'):''}`;
const paint=()=>{$('#pv').innerHTML=drop();window.lucide&&lucide.createIcons()};
const person=(r,c,S)=>{const n=String(r.phone||'').replace(/\D/g,'').replace(/^0/,'233');
return `<details class="item panel" data-s="${esc(r.status)}" data-k="${esc(Object.values(r).join(' '))}"><summary><span class="avatar">${esc(String(r.name||'?')[0].toUpperCase())}</span><span class="grow"><b>${esc(r.name)}</b><br>${esc(r.job||r.kind)}</span><span class="pill">${esc(r.status)}</span></summary><dl>${Object.entries(r).filter(([k])=>!['id','created','status','name'].includes(k)).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><div class="acts"><a href="tel:${esc(r.phone)}">${ic('phone')} Call</a><a href="https://wa.me/${n}" target="_blank" rel="noopener">${ic('message-circle')} WhatsApp</a><select data-c="${c}" data-id="${esc(r.id)}" aria-label="Status">${opts(S,r.status)}</select>${btn(c,r.id,'Delete','trash-2','danger')}</div></details>`};
const empty=t=>`<div class="panel empty">${ic('inbox')}<p>${t}</p></div>`;
const tools=S=>`<div class="tools"><input id="aq" placeholder="Search" aria-label="Search">${S?`<select id="as" aria-label="Status"><option value="">All statuses</option>${opts(S)}</select>`:''}</div>`;
const SUB={Overview:'Your hiring activity at a glance',Jobs:'Post and manage vacancies',Applications:'People who applied through the form',Enquiries:'Messages and staff requests',Settings:'Contact details shown on the website'};
function draw(){const {jobs,applications:ap,enquiries:en,settings:s}=data;
let h=`<div class="top"><div><h1>${tab}</h1><p>${SUB[tab]}</p></div>${(tab==='Overview'||tab==='Jobs')&&edit===null?btn('new','','Post a job','plus','btn'):''}</div>${note?`<p class="toast" role="status">${ic('check-circle')} ${note}</p>`:''}<p id="msg" role="alert"></p>`;note='';
const A=['New','Reviewing','Shortlisted','Rejected','Accepted'],E=['New','In progress','Closed'];
if(tab==='Overview')h+='<div class="stats">'+[['briefcase','Total jobs',jobs.length],['eye','Live jobs',jobs.filter(j=>j.published).length],['file-text','Applications',ap.length],['sparkles','New applications',ap.filter(a=>a.status==='New').length],['clock','Under review',ap.filter(a=>a.status==='Reviewing').length],['users','Staff requests',en.filter(e=>e.kind==='Hire staff').length]].map(([i,a,n])=>`<div class="panel">${ic(i)}<strong>${n}</strong>${a}</div>`).join('')+'</div><h3>Recent applications</h3>'+(ap.slice(0,5).map(r=>person(r,'applications',A)).join('')||empty('No applications yet.'));
if(tab==='Jobs'&&edit!==null){const j=jobs.find(j=>j.id===edit)||{};
h+=`<form id="jobForm" class="cols"><div class="panel fields">${field('title','Job title',j.title,'required','wide')}${field('category','Category',j.category,'required list="cl"')}<datalist id="cl">${CATS.map(c=>`<option value="${c}">`).join('')}</datalist>${field('location','Location',j.location,'required')}<label>Job type<select name="type">${opts(['Full-time','Part-time','Contract','Live-in'],j.type)}</select></label>${field('deadline','Deadline (optional)',j.deadline,'type="date"')}${field('company','Company name',j.company,'required')}${field('whatsapp','Company WhatsApp (CVs go here)',j.whatsapp,'type="tel" required pattern="[0-9+ ]{9,17}" placeholder="024 000 0000"')}${area('description','Description',j.description,'required')}${area('responsibilities','Responsibilities (optional)',j.responsibilities)}${area('requirements','Requirements (optional)',j.requirements)}</div><div class="panel"><h3>Job flyer</h3><div id="pv">${drop()}</div><label class="check"><input type="checkbox" name="published" ${j.published===false?'':'checked'}> Show on website</label><button class="btn" id="save">${ic('save')} Save job</button>${btn('cancel','','Cancel','x')}</div></form>`}
else if(tab==='Jobs')h+=tools()+(jobs.map(j=>`<div class="item panel row" data-k="${esc([j.title,j.company,j.category,j.location].join(' '))}">${j.flyer?`<img src="${esc(j.flyer)}" alt="">`:`<span class="avatar">${ic('briefcase')}</span>`}<span class="grow"><b>${esc(j.title)}</b><br>${esc([j.company,j.location,j.category].filter(Boolean).join(', '))}</span><span class="pill ${j.published?'':'off'}">${j.published?'Live':'Hidden'}</span><div class="acts">${btn('edit',j.id,'Edit','pencil')}${btn('pub',j.id,j.published?'Hide':'Publish',j.published?'eye-off':'eye')}${btn('jobs',j.id,'Delete','trash-2','danger')}</div></div>`).join('')||empty('No jobs yet.')+btn('seed','','Add sample jobs','plus'));
if(tab==='Applications')h+=tools(A)+(ap.map(r=>person(r,'applications',A)).join('')||empty('No applications yet.'));
if(tab==='Enquiries')h+=tools(E)+(en.map(r=>person(r,'enquiries',E)).join('')||empty('No enquiries yet.'));
if(tab==='Settings'){const f=(k,l,x='')=>field(k,l,s[k],x),t=(k,l)=>area(k,l,s[k],'placeholder="Leave blank to keep the current text"');
h+=`<form id="setForm" class="panel fields"><h3 class="wide">${ic('type')} Website text</h3>${f('headline','Homepage headline')}${f('intro','Homepage intro')}${t('about','About us')}${t('mission','Mission')}${t('vision','Vision')}<h3 class="wide">${ic('phone')} Contact details</h3>${f('phone','Phone')}${f('whatsapp','Website WhatsApp')}${f('applyWhatsapp','Backup WhatsApp for CVs')}${f('email','Email')}${f('address','Address')}<button class="btn wide">${ic('save')} Save website</button></form>
<div class="pair"><form id="userForm" class="panel"><h3>${ic('user')} Username</h3>${field('username','New username',uname,'required pattern="[A-Za-z0-9_.]{3,30}" autocapitalize="none"')}${field('password','Current password','','type="password" required')}<button class="btn">Change username</button></form>
<form id="passForm" class="panel"><h3>${ic('lock')} Password</h3>${field('current','Current password','','type="password" required')}${field('next','New password','','type="password" required minlength="8"')}${field('again','Repeat new password','','type="password" required')}<button class="btn">Change password</button></form></div>`}
$('#dash').innerHTML=h;document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));window.lucide&&lucide.createIcons()}
const run=async(f,done='')=>{try{await f();note=done;await load()}catch(e){console.error(e);$('#msg').textContent='That did not save. '+(e?.code==='taken'?'That username is taken.':/wrong-password|invalid-credential/.test(e?.code)?'Current password is incorrect.':e?.code==='permission-denied'?'Publish the Firestore rules and check your admin account.':'Please try again.');$('#msg').scrollIntoView()}};
$('.dash').addEventListener('click',e=>{const b=e.target.closest('button[data-a],button[data-tab],#logout');if(!b)return;const {tab:t,a,id}=b.dataset;
if(t){tab=t;edit=null;pic='';draw()}
else if(b.id==='logout')API.logout().then(()=>go('login'));
else if(a==='new'){tab='Jobs';edit='';pic='';draw()}
else if(a==='cancel'){edit=null;pic='';draw()}
else if(a==='nopic'){pic='';paint()}
else if(a==='edit'){edit=id;pic=data.jobs.find(j=>j.id===id).flyer||'';draw();scrollTo(0,0)}
else if(a==='pub')run(()=>API.update('jobs',id,{published:!data.jobs.find(j=>j.id===id).published}));
else if(a==='seed')run(async()=>{for(const {id,...j} of STARTER)await API.add('jobs',{...j,published:false})});
else{const l=b.querySelector('span');if(l.textContent==='Delete')l.textContent='Tap again to delete';else run(()=>API.del(a,id))}});
const filter=()=>{const v=$('#aq').value.toLowerCase(),s=$('#as')?.value;document.querySelectorAll('#dash .item').forEach(r=>r.hidden=!(r.dataset.k.toLowerCase().includes(v)&&(!s||r.dataset.s===s)))};
$('#dash').addEventListener('input',e=>{if(e.target.id==='aq')filter()});
$('#dash').addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
const id=e.target.id,fail=m=>{$('#msg').textContent=m;$('#msg').scrollIntoView()};
if(id==='setForm'){return run(()=>API.saveSettings(d),'Website updated.')}
if(id==='userForm')return run(()=>API.setUsername(d.username.trim().toLowerCase(),d.password),'Username changed.');
if(id==='passForm')return d.next===d.again?run(()=>API.setPassword(d.current,d.next),'Password changed.'):fail('The new passwords do not match.');
d.published=!!d.published;d.flyer=pic;$('#save').disabled=true;run(async()=>{edit?await API.update('jobs',edit,d):await API.add('jobs',d);edit=null;pic=''},'Job saved.').finally(()=>{const b=$('#save');if(b)b.disabled=false})});
$('#dash').addEventListener('change',async e=>{const t=e.target;
if(t.id==='pic'&&t.files[0]){$('#save').disabled=true;try{pic=await shrink(t.files[0]);paint()}catch(x){console.error(x);$('#msg').textContent='That image could not be read. Use a JPG or PNG.';$('#msg').scrollIntoView()}$('#save').disabled=false}
else if(t.id==='as')filter();else if(t.dataset.c)run(()=>API.update(t.dataset.c,t.dataset.id,{status:t.value}),'Status updated.')});
if(!window.GO)ADMIN();})();
