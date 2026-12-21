/* ANIQRC — pannello «Accessibilità» (21 dicembre 2026).
   Pulsante accanto al selettore di lingua; il pannello regola dimensione del testo, contrasto,
   animazioni, sottolineatura dei collegamenti e spaziatura (WCAG 1.4.4, 1.4.12, 2.2.2, 2.3.3).
   Le scelte sono salvate in localStorage («aniqrc-a11y») e valgono su tutto il sito. © ANIQRC */
(function(){
  if(window.__aniqrcA11y) return; window.__aniqrcA11y=true;
  var ROOT=document.documentElement, KEY='aniqrc-a11y', st={t:0,hc:0,mo:0,ul:0,sp:0};
  try{ var s=JSON.parse(localStorage.getItem(KEY)||'{}'); for(var k in st) if(s[k]!=null) st[k]=+s[k]; }catch(e){}
  function apply(){
    ROOT.classList.toggle('a11y-t1', st.t===1); ROOT.classList.toggle('a11y-t2', st.t===2);
    ROOT.classList.toggle('a11y-hc', !!st.hc); ROOT.classList.toggle('a11y-mo', !!st.mo);
    ROOT.classList.toggle('a11y-ul', !!st.ul); ROOT.classList.toggle('a11y-sp', !!st.sp);
    try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){}
    if(st.mo) [].forEach.call(document.querySelectorAll('video'), function(v){ try{ v.pause(); }catch(e){} });
    try{ window.dispatchEvent(new Event('resize')); }catch(e){}
  }
  var css=
  'html.a11y-t1 body{zoom:1.15}html.a11y-t2 body{zoom:1.3}'+
  'html.a11y-hc body, html.a11y-hc body *:not(img):not(svg):not(svg *):not(video):not(canvas):not(.a11p-ic):not(.a11b){color:#000!important;background-color:#fff!important;background-image:none!important;text-shadow:none!important;box-shadow:none!important;border-color:#000!important}'+
  'html.a11y-hc a{text-decoration:underline!important}html.a11y-hc button,html.a11y-hc .btn,html.a11y-hc .nav-cta{border:2px solid #000!important}html.a11y-hc :focus-visible{outline:3px solid #000!important;outline-offset:3px}'+
  'html.a11y-hc body .a11b.a11b.a11b.a11b{background-color:#000!important;color:#fff!important}html.a11y-hc body .a11b.a11b.a11b svg{color:#fff!important}'+
  'html.a11y-mo *,html.a11y-mo *::before,html.a11y-mo *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'+
  'html.a11y-mo .reveal,html.a11y-mo .fx-wi{opacity:1!important;transform:none!important}html.a11y-mo .newsbar-viewport{overflow-x:auto}'+
  'html.a11y-ul a{text-decoration:underline!important;text-underline-offset:3px}'+
  'html.a11y-sp body *{line-height:1.7!important;letter-spacing:.06em!important;word-spacing:.16em!important}html.a11y-sp body p{margin-bottom:1.4em!important}'+
  '.a11b{appearance:none;display:inline-flex;align-items:center;justify-content:center;width:42px;height:34px;padding:0;margin-left:10px;background:#12263A;border:1px solid #12263A;color:#fff;cursor:pointer;flex:0 0 auto;border-radius:0}'+
  '.a11b svg{width:21px;height:21px}.a11b:hover{background:#1B3550}.a11b.float{position:fixed;top:14px;right:64px;z-index:400;margin:0}'+
  'body.vis .a11b{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.35)}'+
  '.a11p{position:fixed;top:76px;right:22px;z-index:950;width:360px;max-width:calc(100vw - 24px);max-height:calc(100vh - 90px);overflow:auto;background:#fff;color:#12263A;border:1px solid #D6D9DE;box-shadow:0 26px 70px rgba(8,18,30,.28);font-family:Inter,system-ui,sans-serif;zoom:1}'+
  'html.a11y-t1 .a11p{zoom:.87}html.a11y-t2 .a11p{zoom:.77}'+
  '.a11p[hidden]{display:none}.a11p::before{content:"";position:absolute;left:24px;top:-1px;width:70px;height:5px;background:#D0293A}'+
  '.a11p-h{display:flex;align-items:center;justify-content:space-between;padding:20px 22px 4px}.a11p-h h2{font:800 19px "Bricolage Grotesque",Inter,sans-serif;margin:0;letter-spacing:-.01em;color:#12263A}'+
  '.a11p-x{width:36px;height:36px;border:1px solid #D6D9DE;background:#fff;color:#12263A;font-size:20px;line-height:1;cursor:pointer}'+
  '.a11p-s{padding:0 22px 8px;font-size:12.5px;color:#5A6573;line-height:1.5;margin:0}'+
  '.a11p-r{display:flex;align-items:center;gap:14px;padding:13px 22px;border-top:1px solid #E6EAF0}'+
  '.a11p-ic{width:34px;height:34px;display:grid;place-items:center;border:1.5px solid #12263A;flex:0 0 auto}.a11p-ic svg{width:20px;height:20px}'+
  '.a11p-l{flex:1;font-size:14.5px;font-weight:600;line-height:1.3}.a11p-l small{display:block;font-weight:400;font-size:12px;color:#5A6573;margin-top:2px}'+
  '.a11p-sw{width:46px;height:26px;border:0;background:#8A939E;position:relative;cursor:pointer;flex:0 0 auto;padding:0}.a11p-sw::after{content:"";position:absolute;top:4px;left:4px;width:18px;height:18px;background:#fff;transition:left .2s}'+
  '.a11p-sw[aria-checked="true"]{background:#12263A}.a11p-sw[aria-checked="true"]::after{left:24px}'+
  '.a11p-seg{display:flex;border:1px solid #8A939E;flex:0 0 auto}.a11p-seg button{min-width:38px;height:30px;border:0;border-left:1px solid #8A939E;background:#fff;color:#12263A;font:700 12.5px Inter,sans-serif;cursor:pointer}.a11p-seg button:first-child{border-left:0}.a11p-seg button[aria-pressed="true"]{background:#12263A;color:#fff}'+
  '.a11p-f{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 22px 18px;border-top:1px solid #E6EAF0;font-size:13px}.a11p-f a{color:#12263A;font-weight:600}'+
  '.a11p-f button{border:1px solid #12263A;background:#fff;color:#12263A;font:600 13px Inter,sans-serif;padding:8px 12px;cursor:pointer}'+
  '.a11p :focus-visible{outline:2px solid #D0293A;outline-offset:2px}'+
  '.a11y-foot{max-width:1240px;margin:18px auto 0;padding:0 28px;font-size:12.5px}.a11y-foot a{color:inherit;text-decoration:underline;text-underline-offset:3px}'+
  '@media (max-width:860px){.a11p{top:70px;left:12px;right:12px;width:auto}}';
  var tag=document.createElement('style'); tag.id='aniqrc-a11y-css'; tag.textContent=css; document.head.appendChild(tag);
  apply();

  var L={
    it:{btn:'Accessibilità',title:'Accessibilità',sub:'Adatta la lettura del sito. Le scelte restano memorizzate su questo dispositivo.',
        t:'Dimensione del testo',ts:'Normale, grande, molto grande',hc:'Contrasto elevato',hcs:'Testo nero su bianco, bordi marcati',
        mo:'Ferma le animazioni',mos:'Sfondi, nastro notizie, transizioni',ul:'Sottolinea i collegamenti',uls:'Riconoscibili senza il colore',
        sp:'Spaziatura per la lettura',sps:'Interlinea e spazi più ampi',decl:'Dichiarazione di accessibilità',reset:'Ripristina',close:'Chiudi',sizes:['Normale','Grande','Molto grande']},
    en:{btn:'Accessibility',title:'Accessibility',sub:'Adjust how the site reads. Your choices are saved on this device.',
        t:'Text size',ts:'Normal, large, extra large',hc:'High contrast',hcs:'Black text on white, strong borders',
        mo:'Stop animations',mos:'Backgrounds, news ticker, transitions',ul:'Underline links',uls:'Recognisable without colour',
        sp:'Reading spacing',sps:'Wider line and letter spacing',decl:'Accessibility statement',reset:'Reset',close:'Close',sizes:['Normal','Large','Extra large']}
  };
  function lg(){ return L[(ROOT.getAttribute('data-lang')||ROOT.lang)==='en'?'en':'it']; }
  var ICO='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10.6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="6.4" r="1.7" fill="currentColor"/><path d="M6.5 9.2c1.8.5 3.6.8 5.5.8s3.7-.3 5.5-.8M12 10v4.2m0 0-2.6 4.6M12 14.2l2.6 4.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var IC={t:'<path d="M3 19 8 5l5 14M4.8 14h6.4M16 9v6M13 12h6" fill="none" stroke="#12263A" stroke-width="1.8" stroke-linecap="round"/>',
    hc:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="#12263A" stroke-width="1.8"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="#12263A"/>',
    mo:'<rect x="6.5" y="5" width="3.6" height="14" fill="#12263A"/><rect x="13.9" y="5" width="3.6" height="14" fill="#12263A"/>',
    ul:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="#12263A" stroke-width="1.8" stroke-linecap="round"/>',
    sp:'<path d="M4 6h10M4 12h10M4 18h10M19 4v16M17 6l2-2 2 2M17 18l2 2 2-2" fill="none" stroke="#12263A" stroke-width="1.8" stroke-linecap="round"/>'};
  var btn, panel;
  function ic(k){ return '<span class="a11p-ic" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">'+IC[k]+'</svg></span>'; }
  function render(){
    var T=lg();
    btn.setAttribute('aria-label',T.btn); btn.title=T.btn;
    var sw=function(k){ return '<div class="a11p-r">'+ic(k)+'<span class="a11p-l" id="a11p-'+k+'">'+T[k]+'<small>'+T[k+'s']+'</small></span><button type="button" class="a11p-sw" role="switch" data-k="'+k+'" aria-labelledby="a11p-'+k+'" aria-checked="'+(st[k]?'true':'false')+'"></button></div>'; };
    panel.innerHTML='<div class="a11p-h"><h2 id="a11p-title">'+T.title+'</h2><button type="button" class="a11p-x" aria-label="'+T.close+'">×</button></div><p class="a11p-s">'+T.sub+'</p>'+
      '<div class="a11p-r">'+ic('t')+'<span class="a11p-l" id="a11p-t">'+T.t+'<small>'+T.ts+'</small></span><div class="a11p-seg" role="group" aria-labelledby="a11p-t">'+
      ['A','A+','A++'].map(function(x,i){ return '<button type="button" data-t="'+i+'" aria-label="'+T.sizes[i]+'" aria-pressed="'+(st.t===i?'true':'false')+'">'+x+'</button>'; }).join('')+'</div></div>'+
      sw('hc')+sw('mo')+sw('ul')+sw('sp')+
      '<div class="a11p-f"><a href="/accessibilita.html">'+T.decl+'</a><button type="button" class="a11p-reset">'+T.reset+'</button></div>';
  }
  function open(){ render(); panel.hidden=false; btn.setAttribute('aria-expanded','true'); var f=panel.querySelector('.a11p-seg button[aria-pressed="true"]')||panel.querySelector('button'); if(f) f.focus(); }
  function close(back){ panel.hidden=true; btn.setAttribute('aria-expanded','false'); if(back) btn.focus(); }
  function build(){
    if(document.querySelector('.a11b')) return;
    btn=document.createElement('button'); btn.type='button'; btn.className='a11b'; btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-controls','a11p'); btn.setAttribute('data-noi18n',''); btn.innerHTML=ICO;
    var lb=document.getElementById('langBtn');
    if(lb && !lb.classList.contains('float')) lb.parentNode.insertBefore(btn, lb.nextSibling);
    else { btn.classList.add('float'); document.body.appendChild(btn); }
    panel=document.createElement('div'); panel.className='a11p'; panel.id='a11p'; panel.hidden=true; panel.setAttribute('role','dialog'); panel.setAttribute('aria-labelledby','a11p-title'); panel.setAttribute('data-noi18n','');
    document.body.appendChild(panel); render();
    btn.addEventListener('click', function(){ panel.hidden ? open() : close(false); });
    panel.addEventListener('click', function(e){
      e.stopPropagation();
      var b=e.target.closest('button'); if(!b) return;
      if(b.classList.contains('a11p-x')) return close(true);
      if(b.classList.contains('a11p-reset')){ st={t:0,hc:0,mo:0,ul:0,sp:0}; apply(); render(); panel.querySelector('.a11p-reset').focus(); return; }
      if(b.hasAttribute('data-t')){ st.t=+b.getAttribute('data-t'); apply(); render(); panel.querySelector('[data-t="'+st.t+'"]').focus(); return; }
      if(b.hasAttribute('data-k')){ var k=b.getAttribute('data-k'); st[k]=st[k]?0:1; apply(); b.setAttribute('aria-checked', st[k]?'true':'false'); }
    });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape' && !panel.hidden) close(true); });
    document.addEventListener('click', function(e){ if(!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) close(false); });
    if(window.MutationObserver) new MutationObserver(function(){ var T=lg(); btn.setAttribute('aria-label',T.btn); btn.title=T.btn; if(!panel.hidden) render(); }).observe(ROOT,{attributes:true,attributeFilter:['lang','data-lang']});
    try{ window.dispatchEvent(new Event('resize')); }catch(e){}
  }
  /* collegamento alla dichiarazione di accessibilità in fondo a ogni pagina */
  function footLink(){
    var f=document.querySelector('footer'); if(!f || f.querySelector('a[href*="accessibilita"]')) return;
    var d=document.createElement('div'); d.className='a11y-foot';
    d.innerHTML='<a href="/accessibilita.html"><span data-l="it">Dichiarazione di accessibilità</span><span data-l="en" lang="en">Accessibility statement</span></a>';
    f.appendChild(d);
  }
  function start(){ setTimeout(function(){ build(); footLink(); }, 0); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
