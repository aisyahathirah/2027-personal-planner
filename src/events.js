const IC={home:'M3 11l9-8 9 8M5 10v10h14V10',daily:'M5 3h14v12l-6 6H5zM13 21v-6h6M9 8h6M9 12h4',vision:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',deen:'M20 15A9 9 0 1 1 9 4a7 7 0 0 0 11 11z',money:'M3 6h18v13H3zM3 10h18M16 15h2',projects:'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',wellness:'M5 19C5 9 11 4 20 4c0 10-6 15-15 15zM5 19l8-8',wishlist:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',career:'M3 8h18v12H3zM9 8V4h6v4M3 13h18',travel:'M21 4L3 11l7 3 3 7zM10 14l5-5',reflect:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zv14',links:'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',library:'M4 4h4v16H4zM10 4h4v16h-4zM16 5l4-1 2 15-4 1z'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
document.addEventListener('click',e=>{if(e.target.closest('#menu'))document.body.classList.toggle('menu');else document.body.classList.remove('menu')});
const route=()=>location.hash.slice(1).split('-');
function render(){if(!db||ready.size<Object.keys(D).length)return;const a=document.activeElement;if(a&&$('#main').contains(a)&&a.matches('[contenteditable],textarea,input:not([type=checkbox]):not([type=date]):not([type=month])')){dirty=1;return}dirty=0;
const[p,id]=location.hash.slice(1).split('/'),page=V[p]?p:'home';
$('#nav').innerHTML=[['home','Home','🏠'],...PAGES].map(x=>`<a href="#${x[0]}" class="${x[0]==page?'on':''}">${icon(x[0])}${x[1]}</a>`).join('');
const s=$('#q').value.trim().toLowerCase();
if(s){const home={tasks:'daily',boards:'vision',pins:'vision',goals:'vision',lines:'money',accounts:'money',tx:'money',projects:'projects',ptasks:'projects',miles:'projects',wish:'wishlist',jobs:'career',skills:'career',countries:'travel',trips:'travel',journal:'travel',moments:'reflect',checks:'reflect',days:'deen',conf:'reflect',links:'links'};
$('#main').innerHTML=head('Search results','')+Object.keys(D).flatMap(k=>list(k).filter(x=>Object.entries(x).some(([n,v])=>n!='at'&&n!='mod'&&n!='img'&&String(v).toLowerCase().includes(s))).map(x=>{const h=k[0]=='k'?'library/'+k+'~'+x.id:x.project?'projects/'+x.project:x.country?'travel/'+x.country:x.board?'vision/'+x.board:x.m?'reflect/'+x.m:home[k]||'wellness';return`<p class="card"><a href="#${h}" data-go="${x.date||x.month||''}">${E(x.title||'Entry in '+h)}</a></p>`})).join('')||'No matches.';return}
$('#main').innerHTML=V[page](id);clock()}
const clock=()=>{const c=$('#clock');if(c)c.textContent=new Date().toLocaleTimeString('en-MY',{timeZone:'Asia/Kuala_Lumpur'})};setInterval(clock,1000);
function form(k,id,pre){const x=id?D[k][id]:pre,d=$('#dlg');d.innerHTML=`<h3>${id?'Edit':'Add'}</h3>`+fields(k).map(f=>{const v=x[f.n]??'',n=`name="${f.n}"`;let h;
if(f.t=='a')h=`<textarea ${n}>${E(v)}</textarea>`;else if(f.t=='s'||f.t=='r'){const o=f.t=='r'?list(f.o).map(a=>[a.id,a.title]):f.o.split(',').map(a=>a.includes(':')?a.split(':'):[a,a]);h=`<select ${n}>${o.map(([a,b])=>`<option value="${E(a)}" ${a==v?'selected':''}>${E(b)}`).join('')}</select>`}
else if(f.t=='i')h=assets?`<input type="file" accept="image/*" ${n}>`:'<small>Uploads are unavailable in this view.</small>';
else if(f.t=='c')h=`<input type="checkbox" ${n} ${v?'checked':''}>`;else h=`<input ${n} type="${{d:'date',n:'number',tm:'time',u:'url'}[f.t]||'text'}" step="any" value="${E(v)}" ${f.n=='title'?'required':''}>`;
return`<label>${f.l}${h}</label>`}).join('')+`<div class="row"><button class="p" id="save">Save</button><button type="button" id="cancel">Cancel</button></div>`;
const wrap=document.createElement('form');wrap.append(...d.childNodes);d.append(wrap);
$('#cancel').onclick=()=>d.close();
wrap.onsubmit=async e=>{e.preventDefault();const o={...pre};$('#save').disabled=true;
try{for(const f of fields(k)){const el=wrap.elements[f.n];if(!el)continue;if(f.t=='i'){if(el.files[0])o.img=(await assets.upload(el.files[0])).url}else o[f.n]=f.t=='c'?el.checked:el.value}}catch(err){$('#save').disabled=false;return say('Upload failed: '+err.message)}
d.close();put(k,id||newId(),o)};d.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const s=b.dataset;
if(s.new)form(s.new,null,JSON.parse(s.pre));
else if(s.edit){const[k,id]=s.edit.split('/');form(k,id,{})}
else if(s.del){if(!s.sure){s.sure=1;b.textContent='Tap again to delete';return}const[k,id]=s.del.split('/');delete D[k][id];write(k,id);render()}
else if(b.id=='tomorrow'){date=myt(1)<'2027-01-01'?'2027-01-01':myt(1);render();form('tasks',null,{date})}
else if(b.id=='carry'){list('tasks',x=>x.date==date&&!x.done).forEach(x=>put('tasks',x.id,{date:s.to}));date=s.to;render()}
else if(s.move){const[id,n]=s.move.split('/'),a=list('pins',x=>x.board==D.pins[id].board),i=a.findIndex(x=>x.id==id),o=a[i+ +n];if(o){const t=a[i].at;put('pins',id,{at:o.at});put('pins',o.id,{at:t})}}
else if(s.go!=null){$('#q').value='';if(s.go.length==10)date=s.go;if(s.go)month=s.go.slice(0,7);setTimeout(render)}});
document.addEventListener('change',e=>{const t=e.target,s=t.dataset;
if(s.pick){if(!t.value)return;s.pick=='date'?date=t.value:month=t.value;t.blur();render()}
else if(s.tick){const[k,id]=s.tick.split('/');put(k,id,{done:t.checked})}
else if(s.c||s.f){const[k,id,n]=(s.c||s.f).split('/');put(k,id,{[n]:s.c?t.checked:t.value});if(t.matches('select'))t.blur(),render()}
else if(s.st)put('ptasks',s.st,{status:t.value})});
document.addEventListener('focusout',()=>setTimeout(()=>dirty&&render(),250));
$('#q').oninput=render;addEventListener('hashchange',()=>{$('#q').value='';document.activeElement.blur();render();scrollTo(0,0)});
