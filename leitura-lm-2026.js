(() => {
 const d=document, body=d.body;
 if(!body||d.getElementById('lm-aviso'))return;
 const sheet=d.createElement('style');
 sheet.textContent=`
 body,body *{-webkit-user-select:none!important;user-select:none!important}
 body :is(input,textarea,[contenteditable=true],[contenteditable=true] *){-webkit-user-select:text!important;user-select:text!important}
 img,svg,figure{-webkit-user-drag:none;-webkit-touch-callout:none}
 #lm-credito{display:block;clear:both;margin:2rem auto 1rem;max-width:64ch;padding:1.25rem;text-align:center;font:normal 15px/1.6 Georgia,serif;background:#faf6ee;color:#382d27;border-top:1px solid #c9b6a2;overflow-wrap:anywhere}
 #lm-credito a{color:#722c30;text-decoration:underline}
 #lm-aviso{position:fixed;z-index:2147483646;inset:auto 0 1rem;margin:auto;width:fit-content;max-width:90vw;padding:.9em 1.2em;pointer-events:none;background:#482226;color:white;font:16px/1.4 system-ui;text-align:center;border-radius:10px}
 #lm-aviso:empty,#lm-impressao,[data-pr],#print-book,.print-button,button#imprimir,button[onclick*="window.print"]{display:none!important}
 @media print{
 html,body{display:block!important;background:white!important;color:black!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important}
 body>*:not(#lm-impressao),body::before,body::after{display:none!important}
 body #lm-impressao{display:block!important;position:static!important;visibility:visible!important;font:14pt/1.5 Georgia,serif;color:black!important;overflow-wrap:anywhere;white-space:pre-line}
 }`;
 d.head.append(sheet);
 const aviso=d.createElement('div');aviso.id='lm-aviso';aviso.setAttribute('role','status');
 const imp=d.createElement('div');imp.id='lm-impressao';
 const link=d.createElement('a');
 link.href='https://leopoldomeira.com.br'+location.pathname.replace(/index\.html$/,'').replace(/atlas-leitura\.html$/,'');
 link.textContent='Versão de referência · '+link.host+link.pathname;
 const cred=d.createElement('div');cred.id='lm-credito';
 const titular=location.pathname.includes('ernani-chaves')?'Ernani Chaves':'Antonio Leopoldo Meira';
 const credit='© 2026 '+titular+'. Todos os direitos reservados.';
 cred.append(credit,d.createElement('br'),'Solicite autorização para reproduzir, adaptar ou redistribuir a obra, ressalvados os usos permitidos pela legislação.',d.createElement('br'),link);
 imp.textContent=d.title+'\n'+credit+'\nLeitura no site\n'+link.href;
 if(!d.getElementById('direitos'))(d.querySelector('#lm-fim')||body).append(cred);
 body.append(aviso,imp);
 let timer;
 const stop=e=>{
   const t=e.target instanceof Element?e.target:null;
   if(t?.closest('input,textarea,[contenteditable=true]'))return;
   if(['contextmenu','dragstart'].includes(e.type)&&t?.closest('a,button'))return;
   e.preventDefault();
   aviso.textContent='Obra para leitura no site. Para compartilhar, envie o endereço da página.';
   clearTimeout(timer);timer=setTimeout(()=>aviso.textContent='',3500);
 };
 for(const type of ['copy','cut','contextmenu','selectstart','dragstart'])d.addEventListener(type,stop,true);
 window.addEventListener('keydown',e=>{
   if((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&!e.isComposing&&['c','x','s','p','a'].includes(e.key.toLowerCase()))stop(e);
 },true);
})();