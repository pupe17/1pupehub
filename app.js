import {catalog,socials} from './catalog.js';
const $=x=>document.getElementById(x);
const scene=$('scene'),arms=$('arms'),branch=$('branch'),leaves=$('leaves'),wires=$('wires'),dlg=$('dialog');
let lang=0, active=-1, resume=null, modalItem=null, frame=0, armTag='hub';
try{lang=localStorage.getItem('onepupe-preview-lang')==='en'?1:0}catch{}
const tr=(es,en)=>lang?en:es;
const button=(txt,fn,cls)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;if(cls)b.className=cls;b.addEventListener('click',fn);return b};
const link=(txt,url)=>{const a=document.createElement('a');a.textContent=txt;try{const u=new URL(url);if((u.protocol==='https:'||u.protocol==='http:')&&u.hostname!=='1pupehub.com'&&!u.searchParams.has('utm_source')){u.searchParams.set('utm_source','1pupehub');u.searchParams.set('utm_medium','hub');u.searchParams.set('utm_campaign',armTag);url=u.toString();}}catch{}a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
function rowDetail(el,item,mark){
 const b=document.createElement('span'), t=document.createElement('span'),d=document.createElement('small'),m=document.createElement('span');
 t.textContent=item.title;d.textContent=item.detail[lang];b.append(t,d);m.className='mark';m.textContent=mark;m.setAttribute('aria-hidden','true');
 el.append(b,m);el.className='leaf'+(item.soon?' soon':'');if(item.soon)el.setAttribute('aria-label',item.title+' · '+tr('PRONTO','SOON')+' · '+item.detail[lang]);return el;
}
function draw(){
 cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
 const box=scene.getBoundingClientRect(), w=box.width,h=box.height,narrow=w<=660;
 const r=e=>{const x=e.getBoundingClientRect();return{x:x.left-box.left,y:x.top-box.top,w:x.width,h:x.height}};
 const add=(d,color,wide,opacity=1)=>{
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke',color);p.setAttribute('stroke-width',wide);p.setAttribute('stroke-linecap','round');p.setAttribute('opacity',opacity);wires.append(p);};
 wires.replaceChildren();wires.setAttribute('viewBox','0 0 '+w+' '+h);
 Array.from(arms.children).forEach((b,i)=>{
 const a=r(b),left=i<6,ax=left?a.x+a.w:a.x,ay=a.y+a.h/2, x=w*(left?.43:.57),y=h*(.5+(i%6-2.5)*.032);
 const d='M'+x+' '+y+' C'+(x+(ax-x)*.42)+' '+y+' '+(ax+(x-ax)*.47)+' '+ay+' '+ax+' '+ay;
 const show=active===-1||active===i;
 add(d,'#030604',narrow?11:19,show?.92:.43);add(d,'#354c37',narrow?7:13,show?.84:.3);add(d,active===i?'#39ff14':'#8fc555',narrow?1.4:2.1,show?.75:.18);
 if(active===i){
  const current=Array.from(leaves.children);
  current.forEach((el,j)=>{
  const c=r(el), lx=left?c.x:c.x+c.w,ly=c.y+c.h/2,spread=(j-(current.length-1)/2)*(narrow?1.1:2.8);
  const xd=(ax+lx)/2;
  const sub='M'+ax+' '+(ay+spread)+' C'+xd+' '+(ay+spread)+' '+xd+' '+ly+' '+lx+' '+ly;
  add(sub,'#040704',narrow?7:12);add(sub,'#314d29',narrow?5:8);add(sub,'#39ff14',narrow?1.4:2,0.92);
  });
 }
 });
 });
}
function position(){
 const small=scene.clientWidth<=660;
 Array.from(arms.children).forEach((b,i)=>{
 const row=i%6,mirror=i>=6;
 const ring=(small?[13,12,11.5,11.5,12,13]:[20.5,17,15.5,15.5,17,20.5])[row];
 b.style.setProperty('--ax',(mirror?100-ring:ring)+'%');
 b.style.setProperty('--ay',((small?19:21)+row*(small?11.55:11.05))+'%');});
 draw();
}
function render(){
 document.documentElement.lang=tr('es','en');
 $('lang').textContent=tr('EN','ES');$('lang').setAttribute('aria-label',tr('Change language to English','Cambiar idioma a español'));
 $('access').setAttribute('aria-label',tr('Abrir el menú accesible','Open accessible menu'));
 $('instructions').textContent=tr('Selecciona un brazo. Para cerrar, pulsa el mismo brazo o Esc.','Select an arm. To close, select the same arm or press Esc.');
 arms.setAttribute('aria-label',tr('Doce brazos del Multiverso','Twelve arms of the Multiverse'));
 $('closeBranch').setAttribute('aria-label',tr('Cerrar brazo','Close arm'));
 $('closeDialog').setAttribute('aria-label',tr('Cerrar tarjeta','Close card'));
 arms.replaceChildren(...catalog.map((a,i)=>{
 const b=button('',()=>select(i),'arm'),sym=document.createElement('span'),label=document.createElement('b'),end=document.createElement('span');sym.textContent=a[3];sym.className='sig';end.className='sig';end.textContent='·';sym.setAttribute('aria-hidden','true');end.setAttribute('aria-hidden','true');label.textContent=a[lang+1];b.append(sym,label,end);b.id='arm-'+a[0];b.setAttribute('aria-controls','branch');b.setAttribute('aria-expanded',String(active===i));return b;}));
 const sn=$('socials');sn.setAttribute('aria-label',tr('Redes sociales','Social links'));
 armTag='socials';sn.replaceChildren(...socials.map(([n,short,url])=>{const a=link(short,url);a.title=n;a.setAttribute('aria-label',n);return a;}));armTag='hub';
 if(active>=0)renderBranch(false);position();
}
function select(i){
 if(i===active){collapse(true);return}active=i;renderBranch(true);
}
function leafFor(item){
 if(item.soon){const d=document.createElement('div');return rowDetail(d,item,tr('PRONTO','SOON'))}
 if(item.url&&!item.embed){return rowDetail(link('',item.url),item,'●')}
 const b=button('',()=>showCard(item,b));return rowDetail(b,item,item.embed?'▶':'＋');
}
function groupFor(g){
 const wrap=document.createElement('div');wrap.className='group';
 const head=button('',()=>toggleGroup(wrap),'leaf ghead');head.setAttribute('aria-expanded','false');
 const b=document.createElement('span'),t=document.createElement('span'),d=document.createElement('small'),m=document.createElement('span');
 t.textContent=g.title;d.textContent=g.detail[lang];b.append(t,d);m.className='mark';m.textContent='▸';m.setAttribute('aria-hidden','true');
 head.append(b,m);
 const body=document.createElement('div');body.className='gformats';body.hidden=true;
 body.replaceChildren(...g.items.map(leafFor));
 wrap.append(head,body);return wrap;
}
function toggleGroup(wrap){
 const head=wrap.querySelector('.ghead'),body=wrap.querySelector('.gformats'),open=!body.hidden;
 leaves.querySelectorAll('.gformats').forEach(x=>x.hidden=true);
 leaves.querySelectorAll('.ghead').forEach(x=>x.setAttribute('aria-expanded','false'));
 if(!open){body.hidden=false;head.setAttribute('aria-expanded','true')}
 draw();
}
function renderBranch(focus){
 const a=catalog[active];armTag=a[0];scene.dataset.open='true';branch.hidden=false;$('branchTitle').textContent=a[lang+1];
 for(const [j,b] of Array.from(arms.children).entries())b.setAttribute('aria-expanded',String(j===active));
 leaves.replaceChildren(...a[4].map(item=>item.group?groupFor(item):leafFor(item)));
 $('announce').textContent=tr('Brazo abierto: ','Arm open: ')+a[lang+1];
 draw();if(focus)(leaves.querySelector('a,button')||$('closeBranch')).focus({preventScroll:true});
}
function collapse(focus){
 const old=active;active=-1;scene.dataset.open='false';branch.hidden=true;leaves.replaceChildren();
 Array.from(arms.children).forEach(b=>b.setAttribute('aria-expanded','false'));draw();
 $('announce').textContent=tr('Brazo cerrado.','Arm closed.');
 if(focus&&old>=0)arms.children[old].focus({preventScroll:true});
}
function show(title,ref){
 resume=ref;$('dlgTitle').textContent=title;$('dlgBody').replaceChildren();
 if(!dlg.open)dlg.showModal();$('closeDialog').focus({preventScroll:true});
}
function showCard(item,ref){
 modalItem=item;show(item.title,ref);
 if(item.embed){
 const f=document.createElement('iframe');f.src=item.embed;f.title=item.title;f.className=item.kind||'';f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';$('dlgBody').append(f);
 const a=link(tr('Abrir en el servicio original','Open in original service'),item.url);a.className='leaf';$('dlgBody').append(a);
 } else {const p=document.createElement('p');p.textContent=item.detail[lang];$('dlgBody').append(p);}
}
$('lang').addEventListener('click',()=>{lang=1-lang;try{localStorage.setItem('onepupe-preview-lang',tr('es','en'))}catch{}render()});
$('closeBranch').addEventListener('click',()=>collapse(true));
$('closeDialog').addEventListener('click',()=>dlg.close());
$('access').addEventListener('click',()=>{
 show(tr('Menú accesible','Accessible menu'),$('access'));const a=document.createElement('div');a.className='linear';a.append(...catalog.map((row,i)=>button(row[lang+1],()=>{resume=null;dlg.close();if(active===i)renderBranch(true);else select(i)})));$('dlgBody').append(a);
});
dlg.addEventListener('close',()=>{$('dlgBody').replaceChildren();modalItem=null;if(resume?.isConnected)resume.focus({preventScroll:true});resume=null;});
dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open&&active>=0){e.preventDefault();collapse(true)}});
new ResizeObserver(position).observe(scene);render();
