(() => {
 const burger=document.querySelector('.sc-burger'),panel=document.querySelector('.sc-mpanel');
 function toggle(open){if(!burger||!panel)return;panel.classList.toggle('open',open);burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');document.body.style.overflow=open?'hidden':'';}
 if(burger&&panel){burger.addEventListener('click',()=>toggle(!panel.classList.contains('open')));panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));window.addEventListener('resize',()=>{if(innerWidth>900)toggle(false)});}
 const drop=document.querySelector('.sc-drop'),button=drop?.querySelector('button');
 if(button){button.addEventListener('click',()=>{const open=drop.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});document.addEventListener('click',e=>{if(!drop.contains(e.target)){drop.classList.remove('open');button.setAttribute('aria-expanded','false')}});}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(panel?.classList.contains('open')){toggle(false);burger.focus()}drop?.classList.remove('open');button?.setAttribute('aria-expanded','false');}});
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.sc-menu a,.sc-mpanel a').forEach(a=>{if(a.getAttribute('href')===current){a.classList.add('on');a.setAttribute('aria-current','page')}});
 if(current!=='index.html'&&current!=='quem-somos.html'&&current!=='privacidade.html'&&current!=='parceiros.html')drop?.classList.add('on');
 let pixelLoaded=false,choice;try{choice=localStorage.getItem('sc_metrics')}catch{}
 let utm=new URLSearchParams(location.search).get('utm_source');try{if(utm)sessionStorage.setItem('sc_utm',utm);else utm=sessionStorage.getItem('sc_utm')}catch{}
 // O formulário fica em outro domínio: a origem do anúncio e o aceite das métricas (m=1) vão no link.
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="smartcred.pages.dev"]');if(!a)return;const u=new URL(a.href);if(utm)u.searchParams.set('utm_source',utm);if(choice==='yes')u.searchParams.set('m','1');else u.searchParams.delete('m');a.href=u},true);
 function enablePixel(){if(pixelLoaded)return;pixelLoaded=true;
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('init','1299286997704344');fbq('consent','grant');fbq('track','PageView');
 document.addEventListener('click',e=>{if(choice==='yes'&&e.target.closest?.('a[href*="wa.me/"]'))fbq('track','Contact',{content_name:document.title});else if(choice==='yes'&&e.target.closest?.('a[href*="smartcred.pages.dev"]'))fbq('trackCustom','AbriuFormulario',{content_name:document.title})},true);
 document.addEventListener('submit',()=>{if(choice==='yes')fbq('track','Lead',{content_name:document.title})});
 }
 function choose(v){choice=v;try{localStorage.setItem('sc_metrics',v)}catch{}document.querySelector('.cookie-notice')?.remove();if(v==='yes'){if(pixelLoaded)fbq('consent','grant');else enablePixel()}else if(pixelLoaded)fbq('consent','revoke');}
 function preferences(){if(document.querySelector('.cookie-notice'))return;const notice=document.createElement('aside');notice.className='cookie-notice';notice.setAttribute('aria-label','Preferências de privacidade');notice.innerHTML='<strong>Preferências de privacidade</strong><p>Podemos utilizar métricas para melhorar o portal. Você pode recusar sem perder acesso aos serviços. <a href="privacidade.html">Saiba mais</a>.</p><div><button type="button" data-reject>Recusar métricas</button><button type="button" data-accept>Aceitar métricas</button></div>';document.body.append(notice);notice.querySelector('[data-reject]').onclick=()=>choose('no');notice.querySelector('[data-accept]').onclick=()=>choose('yes');}
 document.querySelectorAll('[data-cookie-settings]').forEach(b=>b.addEventListener('click',preferences));if(choice==='yes')enablePixel();else if(choice!=='no')preferences();
})();
