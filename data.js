firebase.initializeApp(window.FIREBASE);
(()=>{const db=firebase.firestore(),au=()=>firebase.auth();
const now=()=>firebase.firestore.FieldValue.serverTimestamp(),rows=s=>s.docs.map(d=>({id:d.id,...d.data()}));
const demo=window.FIREBASE.apiKey==="YOUR_API_KEY";
const defaults={phone:'024 444 8527',whatsapp:'0244448527',applyWhatsapp:'0244448527',email:'',address:'',headline:'',intro:'',about:'',mission:'',vision:''};
const local={
 read:c=>{try{return JSON.parse(localStorage.getItem('shg_'+c)||'[]')}catch{return[]}},
 write:(c,v)=>localStorage.setItem('shg_'+c,JSON.stringify(v)),
 settings:()=>{try{return {...defaults,...JSON.parse(localStorage.getItem('shg_settings')||'{}')}}catch{return {...defaults}}}
};
window.API={
list:async c=>demo?local.read(c):rows(await db.collection(c).orderBy('created','desc').get()),
publicJobs:async()=>demo?STARTER:rows(await db.collection('jobs').where('published','==',true).get()),
add:async(c,d)=>{if(demo){const v={...d,id:'local_'+Date.now()+'_'+Math.random().toString(36).slice(2),created:new Date().toISOString()};const a=local.read(c);a.unshift(v);local.write(c,a);return v}return db.collection(c).add({...d,created:now()})},
update:(c,id,d)=>demo?(()=>{const a=local.read(c),i=a.findIndex(r=>r.id===id);if(i<0)return Promise.reject();a[i]={...a[i],...d};local.write(c,a);return Promise.resolve()})():db.collection(c).doc(id).update(d),
del:(c,id)=>demo?(()=>{const a=local.read(c).filter(r=>r.id!==id);local.write(c,a);return Promise.resolve()})():db.collection(c).doc(id).delete(),
settings:async()=>demo?local.settings():({ ...defaults, ...((await db.doc('settings/site').get()).data()||{}) }),
saveSettings:d=>demo?(()=>{localStorage.setItem('shg_settings',JSON.stringify(d));return Promise.resolve()})():db.doc('settings/site').set(d),
login:async(n,p)=>{const d=await db.doc('logins/'+n.trim().toLowerCase().replace(/\//g,'')).get();if(!d.exists)throw{code:'auth/invalid-credential'};return au().signInWithEmailAndPassword(d.data().email,p)},
reauth:p=>{const u=au().currentUser;return u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,p))},
username:async()=>(await db.doc('admins/'+au().currentUser.uid).get()).data()?.username||'',
setUsername:async(name,pw)=>{await API.reauth(pw);const u=au().currentUser,old=await API.username();if(name===old)return;const ref=db.doc('logins/'+name);if((await ref.get()).exists)throw{code:'taken'};const b=db.batch();b.set(ref,{email:u.email});if(old)b.delete(db.doc('logins/'+old));b.update(db.doc('admins/'+u.uid),{username:name});await b.commit()},
setPassword:async(cur,next)=>{await API.reauth(cur);await au().currentUser.updatePassword(next)},
logout:()=>au().signOut(),
onAdmin:cb=>au().onAuthStateChanged(async u=>cb(!!u&&(await db.doc('admins/'+u.uid).get()).exists))};})();
