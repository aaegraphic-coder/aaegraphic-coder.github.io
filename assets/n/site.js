{
const $=s=>document.querySelector(s), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* hero word */
const words=[...document.querySelectorAll('.swap b')];let wi=0;
if(!calm&&words.length)setInterval(()=>{if(document.hidden)return;const a=words[wi];wi=(wi+1)%words.length;const b=words[wi];a.classList.remove('on');a.classList.add('out');b.style.transition='none';b.classList.remove('out');b.offsetWidth;b.style.transition='';b.classList.add('on')},2600);

/* clock */
const tick=()=>$('#clock').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'}).format();tick();setInterval(tick,15000);

/* the line: tangled at the top of the page, straight by the time the work appears */
const svg=$('#line'),path=svg.firstElementChild,dot=svg.lastElementChild,N=420;let W=0,H=0,k=-1;
const draw=q=>{const e=1-(1-q)**2,R=Math.min(W*.2,H*1.15),pts=[];
 for(let i=0;i<=N;i++){const t=i/N,g=Math.exp(-(((t-.5)/.17)**2))*(1-e),a=t*88;
  pts.push([W*(t*.965)+g*R*(Math.sin(a)+.45*Math.sin(a*.47+1)),H/2+g*H*.36*(Math.cos(a*1.13)+.5*Math.sin(a*.61))])}
 path.setAttribute('d','M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'));dot.setAttribute('cx',pts[N][0]);dot.setAttribute('cy',pts[N][1])};
const size=()=>{W=svg.clientWidth;H=svg.clientHeight;k=-1;step()};
const step=()=>{if(scrollY<innerHeight*.3)document.querySelectorAll('.top nav a').forEach(a=>a.removeAttribute('aria-current'));const q=calm?1:Math.min(1,Math.max(0,scrollY/(innerHeight*.5)));if(q!==k){k=q;draw(q)}};
new ResizeObserver(size).observe(svg);let raf=0;
addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(()=>{raf=0;step()}))},{passive:true});
size();
if(!calm&&path.animate){path.setAttribute('pathLength','1');path.style.strokeDasharray='1';
 const a=path.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1500,easing:'cubic-bezier(.77,0,.175,1)'});
 dot.animate([{opacity:0},{opacity:0,offset:.85},{opacity:1}],{duration:1500});a.onfinish=()=>path.style.strokeDasharray='none'}

/* videos play only while visible */
const vio=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on){v.src||(v.src=v.dataset.src);v.play().catch(()=>{})}else v.pause()}),{threshold:.35});
if(!calm&&!navigator.connection?.saveData)document.querySelectorAll('video').forEach(v=>vio.observe(v));

/* tabs: #portfolio and #cases can be linked to */
const tabs=[...document.querySelectorAll('[role=tab]')],pick=(t,save)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
 if(save)history.replaceState(null,'','#'+t.getAttribute('aria-controls'))};
tabs.forEach((t,i)=>{t.onclick=()=>pick(t,true);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(i+1)%tabs.length];pick(n,true);n.focus()}}});
const fromHash=()=>{const t=tabs.find(x=>'#'+x.getAttribute('aria-controls')===location.hash);if(t){pick(t);$('#work').scrollIntoView()}};
pick(tabs[0]);fromHash();addEventListener('hashchange',fromHash);

/* case list: the row under the pointer or focus opens */
const rows=[...$('#rows').children],openRow=r=>rows.forEach(x=>x.classList.toggle('on',x===r));
rows.forEach(r=>{r.onpointerenter=e=>e.pointerType==='mouse'&&openRow(r);r.onfocusin=()=>openRow(r)});

/* nav state */
const links=[...document.querySelectorAll('.top nav a')];
const mark=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50%'});
['work','about','contact'].forEach(i=>mark.observe($('#'+i)));

/* load more: twelve works at a time */
const batch=12,more=$('#more'),items=[...$('#folio').children];let shown=Math.min(batch,items.length);const limit=()=>{items.forEach((x,i)=>x.hidden=i>=shown);more.hidden=shown>=items.length};limit();
more.onclick=e=>{const first=shown;shown=Math.min(shown+batch,items.length);limit();if(!e.detail)items[first].firstElementChild.focus({preventScroll:true})};

/* portfolio viewer: grow from the thumbnail, slide between works, shrink back */
const cells=[...document.querySelectorAll('#folio button')],box=$('#box'),view=$('#view'),shade=$('.shade'),cap=box.querySelector('p'),ease='cubic-bezier(.32,.72,0,1)';let at=0,cur=null,busy=false;
const thumb=i=>cells[i].querySelector('.ph'),media=i=>thumb(i).firstElementChild,run=(e,k,o)=>calm?Promise.resolve():e.animate(k,{fill:'both',easing:ease,...o}).finished.catch(()=>{});
const ratio=m=>m.tagName==='VIDEO'?m.width/m.height:m.naturalWidth/m.naturalHeight||4/3;
const place=(w,r)=>{const W=innerWidth,H=innerHeight,small=W<=820,mw=Math.min(1240,W-(small?24:176)),mh=H-(small?150:148),x=Math.min(mw,mh*r),y=x/r;Object.assign(w.style,{width:x+'px',height:y+'px',left:(W-x)/2+'px',top:(H-72-y)/2+(small?0:6)+'px'})};
const make=i=>{const m=media(i),w=document.createElement('div'),c=m.cloneNode();w.r=ratio(m);['loading','aria-hidden','style'].forEach(k=>c.removeAttribute(k));
 if(m.tagName==='VIDEO'){c.removeAttribute('poster');c.muted=c.loop=true;c.playsInline=true;c.setAttribute('aria-label',cells[i].dataset.t);
  /* hold the exact frame of the thumbnail until the large copy is ready */
  const f=document.createElement('canvas');if(m.readyState>1){f.width=m.videoWidth;f.height=m.videoHeight;f.getContext('2d').drawImage(m,0,0)}else{f.width=4;f.height=3}w.append(f);
  c.style.opacity=0;c.onloadeddata=()=>{c.currentTime=m.currentTime||0;c.onseeked=()=>{c.style.opacity=1}};c.src=m.dataset.src;calm?c.controls=true:c.play().catch(()=>{})}
 else c.alt=cells[i].dataset.t;w.append(c);place(w,w.r);return w};
const from=(w,i)=>{const R=thumb(i).getBoundingClientRect(),x=parseFloat(w.style.left),y=parseFloat(w.style.top),W=parseFloat(w.style.width),H=parseFloat(w.style.height),fit=getComputedStyle(media(i)).objectFit==='contain',k=Math[fit?'min':'max'](R.width/W,R.height/H),ix=Math.max(0,(W-R.width/k)/2),iy=Math.max(0,(H-R.height/k)/2);
 return{transform:`translate3d(${R.left+R.width/2-x-W/2}px,${R.top+R.height/2-y-H/2}px,0) scale(${k})`,clipPath:`inset(${iy}px ${ix}px)`}},home={transform:'none',clipPath:'inset(0px 0px)'};
const label=i=>{const d=cells[i].dataset,a=cap.querySelector('a');cap.querySelector('strong').textContent=d.t;cap.querySelector('span').textContent=cells[i].querySelector('.pc span').textContent;a.hidden=!d.u;if(d.u)a.href=d.u};
const ui=[cap,...box.querySelectorAll('button')];
const open=async i=>{if(busy)return;busy=true;at=i;const m=media(i);if(m.decode)await m.decode().catch(()=>{});label(i);cur=make(i);view.replaceChildren(cur);const k=from(cur,i);box.showModal();thumb(i).style.visibility='hidden';
 run(shade,[{opacity:0},{opacity:1}],{duration:380,easing:'ease'});ui.forEach(e=>run(e,[{opacity:0},{opacity:1}],{duration:260,delay:200,easing:'ease'}));await run(cur,[k,home],{duration:560});busy=false};
const go=async d=>{if(busy||!box.open)return;busy=true;const old=cur,n=(at+d+shown)%shown,m=media(n);if(m.decode){m.loading='eager';await m.decode().catch(()=>{})}thumb(at).style.visibility='';at=n;label(n);cur=make(n);view.append(cur);
 run(old,[{opacity:1,transform:'none'},{opacity:0,transform:`translate3d(${-70*d}px,0,0)`}],{duration:300,easing:'ease'}).then(()=>old.remove());await run(cur,[{opacity:0,transform:`translate3d(${90*d}px,0,0)`},{opacity:1,transform:'none'}],{duration:440});busy=false};
const shut=async()=>{if(busy||!box.open)return;busy=true;const t=thumb(at),R=t.getBoundingClientRect();if(R.top<70||R.bottom>innerHeight)t.scrollIntoView({block:'center',behavior:'instant'});t.style.visibility='hidden';
 ui.forEach(e=>run(e,[{opacity:1},{opacity:0}],{duration:140,easing:'ease'}));run(shade,[{opacity:1},{opacity:0}],{duration:420,easing:'ease'});await run(cur,[home,from(cur,at)],{duration:460});
 t.style.visibility='';box.close();view.replaceChildren();[shade,...ui].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));cells[at].focus({preventScroll:true});busy=false};
$('#folio').onclick=e=>{const b=e.target.closest('button');b&&open(+b.dataset.i)};
box.onclick=e=>{const c=e.target.closest('button')?.className;c==='p'?go(-1):c==='n'?go(1):(c==='x'||e.target===shade||e.target===view)&&shut()};
box.onkeydown=e=>{e.key==='ArrowLeft'&&go(-1);e.key==='ArrowRight'&&go(1)};box.oncancel=e=>{e.preventDefault();shut()};
['wheel','touchmove'].forEach(k=>box.addEventListener(k,e=>e.cancelable&&e.touches?.length!==2&&!e.ctrlKey&&e.preventDefault(),{passive:false}));
let sx=null;box.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});box.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;sx=null;Math.abs(d)>50&&go(d<0?1:-1)},{passive:true});
addEventListener('resize',()=>{cur&&box.open&&place(cur,cur.r)});

/* reveal: things below the fold fade in one after another as they arrive */
if(!calm&&'IntersectionObserver'in window){let wave=0,when=0;const seen=new IntersectionObserver(es=>{const now=performance.now();if(now-when>120)wave=0;when=now;
  es.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(({target:t})=>{seen.unobserve(t);const d=Math.min(wave++,6)*85;t.style.transitionDelay=d+'ms';t.classList.add('in');setTimeout(()=>{t.classList.remove('rv','in');t.style.transitionDelay=''},d+950)})},{threshold:.06,rootMargin:'0px 0px -7% 0px'});
 document.querySelectorAll('#folio li,.about h2,.about p,.about caption,.about tr,.contact h2,.contact .mail,.contact .foot').forEach(e=>{const r=e.getBoundingClientRect();if(!r.height||r.top>innerHeight*.9){e.classList.add('rv');seen.observe(e)}})}

/* copy email */
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('aaegraphic@gmail.com');b.textContent='Copied'}catch{b.textContent='Press and hold'}setTimeout(()=>b.textContent='Copy',1800)};
}
