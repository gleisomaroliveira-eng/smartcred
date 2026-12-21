(() => {
 const fmt=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',minimumFractionDigits:4,maximumFractionDigits:4});
 const pct=new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
 async function indicator(code,key,format,label){
  const value=document.getElementById(key+'-value'), date=document.getElementById(key+'-date'); if(!value||!date)return;
  let cached;try{cached=JSON.parse(localStorage.getItem('sc_bcb_'+code)||'null')}catch{}
  const today=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date());
  const start=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(Date.now()-30*86400000));
  const order=d=>d.split('/').reverse().join('');
  const valid=d=>d&&typeof d.data==='string'&&/^\d{2}\/\d{2}\/\d{4}$/.test(d.data)&&Number.isFinite(Number(d.valor))&&Number(d.valor)>0&&order(d.data)<=order(today);
  function show(d,stale){value.textContent=format(Number(d.valor));date.textContent=label+' · referência: '+d.data+(stale?' · último dado salvo (fonte indisponível)':'');}
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),10000);
  try{const response=await fetch('https://api.bcb.gov.br/dados/serie/bcdata.sgs.'+code+'/dados?formato=json&dataInicial='+encodeURIComponent(start)+'&dataFinal='+encodeURIComponent(today),{signal:ctrl.signal,cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);const rows=await response.json(), d=rows.filter(valid).sort((a,b)=>order(a.data).localeCompare(order(b.data))).at(-1);if(!valid(d))throw Error('Dados inválidos');show(d,false);try{localStorage.setItem('sc_bcb_'+code,JSON.stringify(d))}catch{}}
  catch{if(valid(cached))show(cached,true);else{value.textContent='Indisponível';date.textContent='Não foi possível consultar agora. Acesse a fonte oficial.';}}finally{clearTimeout(timeout);}
 }
 function refresh(){indicator(1,'usd',v=>fmt.format(v),'PTAX venda');indicator(432,'selic',v=>pct.format(v)+'% a.a.','Meta Selic');}
 refresh();setInterval(refresh,30*60*1000);
})();
