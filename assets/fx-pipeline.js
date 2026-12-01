/* Funnelish AI pipeline explainer: auto-plays the six scenes while visible; clicking a step pauses on it */
(function(){
  var fig=document.querySelector('.fx');if(!fig)return;
  var tabs=[].slice.call(fig.querySelectorAll('.fx-tabs button')),scenes=[].slice.call(fig.querySelectorAll('.fx-s'));
  var bar=fig.querySelector('.fx-prog i'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR=[4200,4600,5600,5600,6200,5600],i=0,t=0,paused=reduce,visible=false;
  scenes.forEach(function(s,k){s.id='fx-s'+k;tabs[k].setAttribute('aria-controls',s.id);tabs[k].id='fx-t'+k;s.setAttribute('aria-labelledby','fx-t'+k)});
  /* count the estimated CVR up when the last scene opens */
  function count(sc){[].forEach.call(sc.querySelectorAll('.fx-cvr b[data-to]'),function(el,n){var to=+el.getAttribute('data-to');if(reduce){el.textContent=to.toFixed(1)+'%';return}el.textContent='0.0%';var st=performance.now()+1600+n*200;(function f(now){var t=Math.min(1,Math.max(0,(now-st)/1200)),e=1-Math.pow(1-t,3);el.textContent=(to*e).toFixed(1)+'%';if(t<1)requestAnimationFrame(f)})(performance.now())})}
  function go(k){
    i=(k+scenes.length)%scenes.length;
    scenes.forEach(function(s,n){s.classList.toggle('on',n===i)});count(scenes[i]);
    tabs.forEach(function(b,n){b.setAttribute('aria-selected',n===i?'true':'false');b.tabIndex=n===i?0:-1});
    clearTimeout(t);fig.classList.remove('run');
    if(paused||!visible)return;
    fig.style.setProperty('--dur',DUR[i]+'ms');void bar.offsetWidth;fig.classList.add('run');
    t=setTimeout(function(){go(i+1)},DUR[i]);
  }
  tabs.forEach(function(b,n){b.addEventListener('click',function(){paused=true;fig.classList.add('paused');go(n)})});
  fig.querySelector('.fx-tabs').addEventListener('keydown',function(e){
    var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();
    paused=true;fig.classList.add('paused');go(i+d);tabs[i].focus();
  });
  if(reduce)fig.classList.add('paused');
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v===visible)return;visible=v;if(v)go(i);else{clearTimeout(t);fig.classList.remove('run')}},{threshold:.35}).observe(fig);
  }else{visible=true}
  go(0);
})();
