{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lite=u=>matchMedia('(max-width:640px)').matches?u.replace(/(assets\/[tc]\/)(?=[^/]+$)/,'$1m/'):u;
const vio=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on){if(v.dataset.off)return;v.src||(v.src=lite(v.dataset.src));v.play().catch(()=>{})}else v.pause()}),{threshold:.3});
document.querySelectorAll('video[data-src]').forEach(v=>{if(calm||navigator.connection?.saveData){v.src=lite(v.dataset.src);v.controls=true}else vio.observe(v)});
document.querySelectorAll('video.walk').forEach(v=>v.addEventListener('click',()=>{if(v.controls)return;if(v.paused){delete v.dataset.off;v.play()}else{v.dataset.off=1;v.pause()}}));
const links=[...document.querySelectorAll('.toc a')];
const mark=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>{const on=a.hash==='#'+e.target.id;on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');if(on)a.parentNode.scrollTo({left:a.offsetLeft-24,behavior:calm?'auto':'smooth'})})}),{rootMargin:'-35% 0px -60%'});
document.querySelectorAll('.part[id]').forEach(s=>mark.observe(s));
const toc=document.querySelector('.toc');if(toc){const tl=toc.querySelector('.tl'),tp=document.createElement('div'),cp=tl.cloneNode();tp.className='tp';tp.setAttribute('aria-hidden','true');
 links.forEach(a=>{const s=document.createElement('span');s.textContent=a.textContent;cp.append(s)});tp.append(cp);toc.append(tp);
 const parts=links.map(a=>document.querySelector(a.hash));let q=0;
 /* the edge reaches a label exactly when its section starts */
 const fill=()=>{q=0;const y=innerHeight*.35,W=toc.clientWidth,T=parts.map(x=>x.getBoundingClientRect().top-y),X=links.map((a,i)=>i?a.getBoundingClientRect().left-14:0);T.push(parts.at(-1).getBoundingClientRect().bottom-y);X.push(W);
  let e=0;for(let i=0;i<parts.length;i++)if(T[i]<=0)e=X[i]+(X[i+1]-X[i])*Math.min(1,-T[i]/(T[i+1]-T[i]));
  tp.style.setProperty('--e',Math.max(0,e)+'px');tp.style.setProperty('--s',-tl.scrollLeft+'px')};
 const ask=()=>{q||(q=requestAnimationFrame(fill))};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);tl.addEventListener('scroll',ask,{passive:true});fill()}
/* clock: Indonesia time, the ring fills once a minute */
{const c=document.getElementById('clock'),arc=document.querySelector('.ring circle+circle');if(c){const f=new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',hour12:true,timeZone:'Asia/Jakarta'}),hm=c.querySelector('b'),ap=c.querySelector('.ap');
 const sync=()=>{const s=Date.now()%60000/1000;if(calm)arc.style.strokeDashoffset=60-s;else{arc.style.animation='none';arc.getBoundingClientRect();arc.style.animation='';arc.style.animationDelay=-s+'s'}};
 const tick=()=>{const p=Object.fromEntries(f.formatToParts().map(x=>[x.type,x.value]));hm.textContent=p.hour+':'+p.minute;ap.textContent=p.dayPeriod;if(calm)sync();setTimeout(tick,1005-Date.now()%1000)};
 tick();sync();document.addEventListener('visibilitychange',()=>document.hidden||sync())}}
const doc=document.querySelector('.doc');if(doc){const b=doc.querySelector('.btn'),cl=doc.querySelector('.flag span'),h=doc.querySelector('.tip h3'),p=doc.querySelector('.tip p'),A=[cl.textContent,h.textContent,p.textContent];
 b.onclick=()=>{const ok=doc.classList.toggle('ok');cl.textContent=ok?'Liability is capped at the contract value for both parties.':A[0];h.textContent=ok?'Clause balanced':A[1];p.textContent=ok?'Both sides now carry the same risk. The person decided, not the AI.':A[2];b.textContent=ok?'Undo':'Accept the fairer version'}}
const r=document.getElementById('w');if(r){const f=()=>r.closest('.de').style.setProperty('--w',r.value+'%');r.oninput=f;f()}
const tok=document.querySelector('.tok');if(tok)tok.onchange=e=>tok.style.setProperty('--'+e.target.name,e.target.value);
const cv=document.querySelector('.cv');if(cv){const b=cv.querySelector('.btn');b.onclick=()=>{const f=cv.classList.toggle('full');b.textContent=f?'Clear the profile':'Upload a sample CV';cv.querySelector('p').textContent=f?'Profile filled. Nothing to type, only to check.':'Try it with a sample file.'}}
const rank=document.querySelector('.rank');if(rank){const ol=rank.querySelector('ol'),li=[...ol.children];
 const sort=()=>{const w=[...rank.querySelectorAll('input:checked')].map(x=>x.value),old=new Map(li.map(x=>[x,x.getBoundingClientRect().top]));
  const n=x=>w.filter(k=>x.dataset.has.includes(k)).length;li.forEach(x=>x.querySelector('em').textContent=w.length?`${n(x)} of ${w.length} match`:'');
  li.slice().sort((a,b)=>n(b)-n(a)||li.indexOf(a)-li.indexOf(b)).forEach(x=>ol.append(x));
  if(!calm)li.forEach(x=>{const d=old.get(x)-x.getBoundingClientRect().top;d&&x.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:320,easing:'cubic-bezier(.77,0,.175,1)'})})};
 rank.onchange=sort;sort()}
const rew=document.querySelector('.rew');if(rew)rew.onchange=()=>{const c=[...rew.querySelectorAll('input:checked')],n=c.length,sum=c.reduce((a,x)=>a+ +x.value,0);
 rew.querySelector('.track i').style.transform=`scaleX(${n/3})`;rew.querySelectorAll('li').forEach((x,i)=>x.classList.toggle('on',i<n));
 rew.querySelector('strong').textContent='$'+(n===3?sum*.82:sum).toFixed(2);
 rew.querySelector('p span').textContent=['Pick one to unlock a free gift.','Add one more for free shipping.','Add one more to get 18% off.','Full routine. 18% off, free shipping and a gift.'][n]};
const ko=document.querySelector('.ko:not(.dep)');if(ko)ko.onchange=()=>{const b=ko.querySelector('[name=kb]:checked'),e=[...ko.querySelectorAll('[type=checkbox]:checked')].reduce((a,x)=>a+ +x.value,0),d=+b.dataset.s,$=c=>ko.querySelector(c),f=n=>'$'+n.toFixed(2);
 $('.kn').textContent=b.nextElementSibling.firstChild.textContent;$('.kp').textContent=f(+b.value);$('.ke').textContent=e?f(e):'None';$('.ks').textContent=d?f(d):'Free';$('.kt').textContent=$('.kt2').textContent=f(+b.value+d+e+2)};
document.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input'),set=v=>{r.value=v;b.style.setProperty('--x',v+'%')};r.oninput=()=>set(r.value);
 const at=e=>{const q=b.getBoundingClientRect();set(Math.min(100,Math.max(0,Math.round((e.clientX-q.left)/q.width*100))))};
 b.ondragstart=e=>e.preventDefault();b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);b.dataset.d=1;at(e)};b.onpointermove=e=>b.dataset.d&&at(e);b.onpointerup=b.onpointercancel=()=>delete b.dataset.d});
const dep=document.querySelector('.dep');if(dep)dep.onchange=()=>{const a=[...dep.querySelectorAll('input')],m=a.filter(x=>!x.checked).length;
 dep.querySelector('.dn').textContent=m?`${m} document${m>1?'s':''} missing`:'Ready to depart';dep.querySelector('.track i').style.transform=`scaleX(${1-m/a.length})`;dep.querySelector('.pay').classList.toggle('off',m>0)};
/* reveal: things below the fold fade in one after another as they arrive */
if(!calm&&'IntersectionObserver'in window){let wave=0,when=0;const seen=new IntersectionObserver(es=>{const now=performance.now();if(now-when>120)wave=0;when=now;
  es.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(({target:t})=>{seen.unobserve(t);const d=Math.min(wave++,6)*85;t.style.transitionDelay=d+'ms';t.classList.add('in');setTimeout(()=>{t.classList.remove('rv','in');t.style.transitionDelay=''},d+950)})},{threshold:.06,rootMargin:'0px 0px -7% 0px'});
 document.querySelectorAll('.nums p,.say>*,.side>*,.m>figure,.choose li,.gap>p,.lib>div,.doc>*,.de,.rank>*,.zoo,.ko>*,.part>.note,main>.note').forEach(e=>{const r=e.getBoundingClientRect();if(!r.height||r.top>innerHeight*.9){e.classList.add('rv');seen.observe(e)}})}
/* next project: reach the end, keep scrolling, the line fills and the next case opens */
const nx=document.querySelector('.next'),root=document.documentElement;
if(nx){if(calm){root.classList.add('still');root.classList.remove('arr')}else{const ti=nx.querySelector('strong');let p=0,goal=0,raf=0,since=0,last=0,y0=null,gone=false,pass=false;
 const stop=e=>e.preventDefault(),lock=on=>['wheel','touchmove'].forEach(k=>on?addEventListener(k,stop,{passive:false}):removeEventListener(k,stop));
 const end=()=>scrollY+innerHeight>=root.scrollHeight-3;
 /* every input only moves the goal; the drawn value glides after it */
 const glide=()=>{raf=0;if(gone)return;if(goal&&y0===null&&performance.now()-last>420)goal=0;p+=(goal-p)*(goal?.16:.09);if(goal>=1&&p>.985)return go();if(!goal&&p<.002)p=0;
  nx.style.setProperty('--p',p.toFixed(4));ti.style.transform=p?`translate3d(0,${(-28*p).toFixed(2)}px,0)`:'';if(p||goal)raf=requestAnimationFrame(glide)};
 const aim=v=>{goal=Math.max(0,Math.min(1,v));last=performance.now();raf||(raf=requestAnimationFrame(glide))};
 const reset=()=>{gone=false;p=goal=0;nx.style.setProperty('--p',0);ti.style.transform='';ti.getAnimations().forEach(a=>a.cancel());document.querySelector('.veil')?.remove();root.classList.remove('leave','arr','lift');lock(false)};
 const go=()=>{if(gone)return;gone=true;lock(true);nx.style.setProperty('--p',1);const top=Math.max(0,nx.getBoundingClientRect().top),b=ti.getBoundingClientRect(),y=-28*p,o={duration:850,easing:'cubic-bezier(.76,0,.24,1)',fill:'both'};
  const v=document.createElement('div');v.className='veil';v.style.height=top+2+'px';document.body.append(v);root.classList.add('leave');
  v.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],o);
  const a=ti.animate([{transform:`translate3d(0,${y}px,0)`},{transform:`translate3d(0,${y+(innerHeight-b.height)/2-b.top}px,0)`}],o);
  a.onfinish=()=>{try{sessionStorage.nx=ti.textContent}catch{}pass=true;nx.click();pass=false;setTimeout(reset,5000)}};
 nx.addEventListener('click',e=>{if(pass||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();go()});
 addEventListener('scroll',()=>{if(!end())since=0;else if(!since)since=performance.now()},{passive:true});
 /* the first moments at the end are ignored, so leftover momentum never skips the footer */
 addEventListener('wheel',e=>{if(gone||e.ctrlKey)return;const n=performance.now();if(!end()||e.deltaY<=0){if(goal)aim(0);return}since||(since=n);if(n-since<400)return;aim(goal+Math.min(80,e.deltaY*(e.deltaMode?30:1))/900)},{passive:true});
 addEventListener('touchstart',e=>{y0=end()&&!gone?e.touches[0].clientY:null},{passive:true});
 addEventListener('touchmove',e=>{if(y0!==null&&!gone)aim((y0-e.touches[0].clientY-20)/(innerHeight*.26))},{passive:true});
 addEventListener('touchend',()=>{if(y0!==null){y0=null;if(goal<1)last=0}},{passive:true});
 addEventListener('pageshow',e=>{if(e.persisted)reset()});
 /* lift the sheet only once the first picture is ready, so nothing stutters behind it */
 if(root.classList.contains('arr')){lock(true);const m=document.querySelector('.cover img'),wait=x=>new Promise(r=>setTimeout(r,x));
  Promise.all([wait(140),document.fonts.ready,Promise.race([m?m.decode().catch(()=>{}):0,wait(700)])]).then(()=>requestAnimationFrame(()=>{root.classList.add('lift');setTimeout(()=>{root.classList.remove('arr','lift');lock(false)},1250)}))}
}}
}
