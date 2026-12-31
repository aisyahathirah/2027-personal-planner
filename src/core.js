const D={},ready=new Set();for(const k of[...Object.keys(F),'days','conf'])D[k]={};
let db,uid,assets,q={},dirty=0,date=myt()<'2027-01-01'?'2027-01-01':myt(),month=date.slice(0,7);
const list=(k,f)=>Object.entries(D[k]).map(([id,v])=>({id,...v})).filter(f||(()=>1)).sort((a,b)=>((a.date||a.month||'')+a.at).localeCompare((b.date||b.month||'')+b.at));
const sum=(a,p)=>a.reduce((s,x)=>s+(+x[p]||0),0),rm=n=>'RM '+n.toLocaleString('en-MY',{maximumFractionDigits:2}),pct=(a,b)=>b?Math.round(a/b*100):0;
const bar=(label,a,b,txt)=>`<div><div class="row"><span>${E(label)}</span><small>${txt??pct(a,b)+'%'}</small></div><progress max="${b||1}" value="${a}"></progress></div>`;
const chain={};
function put(k,id,patch){if(!ready.has(k))return say('Still loading, try again in a moment.');const v={at:String(Date.now()),...D[k][id],...patch,mod:Date.now()};delete v.id;D[k][id]=v;write(k,id,v);render()}
function write(k,id,v){const key=k+id;chain[key]=(chain[key]||Promise.resolve()).then(()=>{const r=db.collection(`data/users/${uid}/lists/${k}`).doc(id);return v?r.set(v):r.delete()}).catch(e=>say('Not saved: '+e.message))}
const say=t=>$('#msg').textContent=t,newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const link=u=>/^https:\/\//.test(u||'')?`<a href="${E(u)}" target="_blank" rel="noopener">Open link</a>`:u?`<small>${E(u)}</small>`:'';
const data=o=>E(JSON.stringify(o));
const add=(k,label,preset={})=>`<button class="p" data-new="${k}" data-pre="${data(preset)}">+ ${label}</button>`;
function card(k,x,extra=''){const fs=fields(k),chk=fs.some(f=>f.n=='done');
const body=fs.slice(1).map(f=>{const v=x[f.n];if(!v||f.n=='done'||f.n=='color')return'';if(f.t=='i')return`<img class="ph" src="${E(v)}" alt="${E(x.title)}">`;if(f.t=='u')return`<div>${link(v)}</div>`;const o=f.t=='r'?D[f.o][v]?.title:f.n=='month'?M[+v.slice(5)-1]:v;return`<div class="pre"><small>${f.l}:</small> ${E(o)}</div>`}).join('');
return`<div class="${k=='tasks'?'note':'card'} ${x.done?'done':''}" style="--c:${COL[x.color]||COL.Cream}"><div class="row">${chk?`<input type="checkbox" aria-label="Done" data-tick="${k}/${x.id}" ${x.done?'checked':''}>`:''}<h3>${E(x.title)}</h3></div>${body}${extra}<div class="row"><button data-edit="${k}/${x.id}">Edit</button><button data-del="${k}/${x.id}">Delete</button></div></div>`}
function block(title,k,f,preset,extra){const a=list(k,f);return`<h2>${title}</h2><p>${add(k,'Add',preset)}</p><div class="grid">${a.map(x=>card(k,x,extra?.(x))).join('')||'<p class="mute">Nothing here yet. Press Add to begin.</p>'}</div>`}
const head=(t,s)=>`<h1>${t}</h1><p class="mute">${s}</p>`;
const pick=(id,type,v)=>`<input type="${type}" data-pick="${id}" value="${v}" min="2027-01${type=='date'?'-01':''}" max="2027-12${type=='date'?'-31':''}">`;
const area=(k,id,n,label,type='')=>`<label><h3>${label}</h3>${type?`<input type="${type}" data-f="${k}/${id}/${n}" value="${E(D[k][id]?.[n])}">`:`<textarea data-f="${k}/${id}/${n}">${E(D[k][id]?.[n])}</textarea>`}</label>`;
const tick=(k,id,n,label)=>`<label class="card"><input type="checkbox" data-c="${k}/${id}/${n}" ${D[k][id]?.[n]?'checked':''}> ${E(label)}</label>`;
const prayed=d=>PR.filter(p=>D.days[d]?.[p]).length;
