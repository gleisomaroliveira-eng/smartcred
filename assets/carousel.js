(() => {
 const root=document.querySelector('[data-carousel]'); if(!root)return;
 const slides=[...root.querySelectorAll('[data-slide]')], dots=[...root.querySelectorAll('[data-dot]')];
 const pause=root.querySelector('[data-pause]'), reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let current=0, timer=null, paused=reduced.matches, hovering=false, focused=false;
 function show(index){current=(index+slides.length)%slides.length; slides.forEach((s,i)=>{s.hidden=i!==current;s.classList.toggle('is-active',i===current);}); dots.forEach((d,i)=>{d.classList.toggle('is-active',i===current);d.setAttribute('aria-pressed',String(i===current));});}
 function schedule(){clearInterval(timer);timer=null;if(!paused&&!hovering&&!focused&&!document.hidden)timer=setInterval(()=>show(current+1),7000);}
 function pauseLabel(){pause.textContent=paused?'Reproduzir':'Pausar';pause.setAttribute('aria-label',paused?'Retomar rotação automática':'Pausar rotação automática');}
 function select(i){show(i);schedule();}
 root.querySelector('[data-prev]').addEventListener('click',()=>select(current-1));
 root.querySelector('[data-next]').addEventListener('click',()=>select(current+1));
 dots.forEach((d,i)=>d.addEventListener('click',()=>select(i)));
 pause.addEventListener('click',()=>{paused=!paused;pauseLabel();schedule();});
 root.addEventListener('mouseenter',()=>{hovering=true;schedule();});root.addEventListener('mouseleave',()=>{hovering=false;schedule();});
 root.addEventListener('focusin',()=>{focused=true;schedule();});root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;schedule();}});
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{paused=reduced.matches;pauseLabel();schedule();});
 show(0);pauseLabel();schedule();
})();
