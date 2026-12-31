// Claude database inside an Artifact; browser storage everywhere else (e.g. GitHub Pages).
function localDb(){const P='planner-dev:';const read=p=>{try{return JSON.parse(localStorage.getItem(P+p))||{}}catch{return{}}};const subs={};
const emit=p=>subs[p]?.({metadata:{fromCache:false},size:Object.keys(read(p)).length,docs:Object.entries(read(p)).map(([id,v])=>({id,data:()=>v}))});
const save=(p,o)=>{localStorage.setItem(P+p,JSON.stringify(o));emit(p)};
return{collection:p=>({onSnapshot(f){subs[p]=f;setTimeout(()=>emit(p))},doc:id=>({async set(v){save(p,{...read(p),[id]:v})},async delete(){const o=read(p);delete o[id];save(p,o)}})})}}
const localAssets={upload:f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok({url:r.result});r.onerror=no;r.readAsDataURL(f)})};
(async()=>{const c=window.claude;let d;
if(c){d=await c.use('db');const u=await c.use('user');uid=u&&await u.id();assets=await c.use('assets')}
else{d=localDb();uid='local';assets=localAssets}
if(!d||!uid){$('#main').textContent='Please sign in to Claude to load and save.';return}
db=d;
for(const k of Object.keys(D))db.collection(`data/users/${uid}/lists/${k}`).onSnapshot(s=>{if(s.metadata.fromCache&&!s.size)return;D[k]={};s.docs.forEach(x=>D[k][x.id]={...x.data()});ready.add(k);if(ready.size==Object.keys(D).length)say('');render()},e=>say('Could not load: '+e.message))})();
