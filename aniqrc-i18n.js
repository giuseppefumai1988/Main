/* ANIQRC — versione inglese del sito (12 novembre 2026).
   Sostituisce il pulsante giorno/notte con il selettore Italiano / English.
   Come funziona: le pagine restano scritte in italiano; quando si sceglie
   l'inglese, ogni frammento di testo viene cercato nel dizionario
   i18n-en.json e sostituito. Non tocca markup, link né script: cambia solo
   il testo (e gli attributi placeholder, title, aria-label, alt).
   La scelta è ricordata (localStorage «aniqrc-lang», condivisa con VIGIL);
   link diretto con ?lang=en. © ANIQRC */
(function(){
  if(window.__aniqrcI18n) return;
  var ROOT=document.documentElement, KEY='aniqrc-lang', DICT_URL='i18n-en.json?v=14';
  var INLINE={A:1,ABBR:1,B:1,BDI:1,BDO:1,BR:1,CITE:1,DFN:1,EM:1,I:1,KBD:1,MARK:1,Q:1,S:1,SAMP:1,SMALL:1,SPAN:1,STRONG:1,SUB:1,SUP:1,TIME:1,U:1,VAR:1,WBR:1,DEL:1,INS:1};
  var SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,CODE:1,PRE:1,TEXTAREA:1,TEMPLATE:1,IFRAME:1,svg:1,SVG:1,CANVAS:1,VIDEO:1,AUDIO:1,SELECT:1,OPTION:0};
  var ATTRS=['placeholder','title','aria-label','alt'];
  var LETTER=/[A-Za-zÀ-ÿ]/;

  function norm(s){ return (s||'').replace(/\s+/g,' ').trim(); }
  function h(s){ var x=0x811c9dc5; for(var i=0;i<s.length;i++){ x^=s.charCodeAt(i); x=(x+((x<<1)+(x<<4)+(x<<7)+(x<<8)+(x<<24)))>>>0; } return ('0000000'+x.toString(16)).slice(-8); }
  function skipped(el){
    for(var e=el; e && e!==document.body; e=e.parentNode){
      if(e.nodeType!==1) continue;
      if(SKIP[e.nodeName]) return true;
      if(e.hasAttribute('data-noi18n') || e.hasAttribute('data-l') || e.getAttribute('translate')==='no' || e.classList.contains('langbtn')) return true;
    }
    return false;
  }
  function blockOf(node){ var e=node.parentNode; while(e && e!==document.body && INLINE[e.nodeName] && e.parentNode) e=e.parentNode; return e; }
  function frags(block){
    var out=[], w=document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);
    for(var n=w.nextNode(); n; n=w.nextNode()){
      if(!LETTER.test(n.nodeValue)) continue;
      if(blockOf(n)!==block) continue;
      if(skipped(n.parentNode)) continue;
      out.push(n);
    }
    return out;
  }
  function blockKey(block, list){
    var t=list.map(function(n){ return n.__it!==undefined ? n.__it : n.nodeValue; }).join('|');
    return h(norm(t).replace(/[0-9]/g,''));
  }
  /* raccoglie tutti i frammenti traducibili sotto root */
  function collect(root){
    var seen=new Set(), items=[];
    var w=document.createTreeWalker(root||document.body, NodeFilter.SHOW_TEXT, null);
    for(var n=w.nextNode(); n; n=w.nextNode()){
      if(!LETTER.test(n.nodeValue) || skipped(n.parentNode)) continue;
      var b=blockOf(n); if(!b || seen.has(b)) continue; seen.add(b);
      var list=frags(b); if(!list.length) continue;
      var bk=blockKey(b, list);
      list.forEach(function(t,i){ items.push({node:t, key:bk+'.'+i, text:norm(t.__it!==undefined?t.__it:t.nodeValue), block:b}); });
    }
    var els=(root||document.body).querySelectorAll('[placeholder],[title],[aria-label],[alt],input[type=submit],input[type=button]');
    [].forEach.call(els, function(el){
      if(skipped(el)) return;
      ATTRS.concat(el.matches('input[type=submit],input[type=button]')?['value']:[]).forEach(function(a){
        var v=el.__ita && el.__ita[a]!==undefined ? el.__ita[a] : el.getAttribute(a);
        if(v && LETTER.test(v)) items.push({el:el, attr:a, key:'a.'+h(norm(v)), text:norm(v)});
      });
    });
    return items;
  }

  var dict=null, lang='it', obs=null;
  function apply(items){
    items.forEach(function(it){
      var en=dict[it.key]; if(en===undefined) return;
      if(it.node){
        var n=it.node; if(n.__it===undefined) n.__it=n.nodeValue;
        var o=n.__it, lead=o.match(/^\s*/)[0], trail=o.match(/\s*$/)[0];
        n.nodeValue=lead+en+trail;
      } else {
        var el=it.el; el.__ita=el.__ita||{}; if(el.__ita[it.attr]===undefined) el.__ita[it.attr]=el.getAttribute(it.attr);
        el.setAttribute(it.attr, en);
      }
    });
  }
  function translateAll(){
    apply(collect(document.body));
    if(document.title){ if(ROOT.__itTitle===undefined) ROOT.__itTitle=document.title; var t=dict['a.'+h(norm(ROOT.__itTitle))]; if(t) document.title=t; }
  }
  function restore(){
    var w=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    for(var n=w.nextNode(); n; n=w.nextNode()){ if(n.__it!==undefined){ n.nodeValue=n.__it; delete n.__it; } }
    [].forEach.call(document.querySelectorAll('*'), function(el){ if(el.__ita){ for(var a in el.__ita) el.setAttribute(a, el.__ita[a]); delete el.__ita; } });
    if(ROOT.__itTitle!==undefined) document.title=ROOT.__itTitle;
  }
  function watch(on){
    if(obs){ obs.disconnect(); obs=null; }
    if(!on || !window.MutationObserver) return;
    var pending=false;
    obs=new MutationObserver(function(){ if(pending) return; pending=true;
      requestAnimationFrame(function(){ pending=false; obs.disconnect(); translateAll(); obs.observe(document.body,{childList:true,subtree:true,characterData:true}); }); });
    obs.observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  function loadDict(cb){
    if(dict) return cb();
    fetch(DICT_URL).then(function(r){ return r.json(); }).then(function(d){ dict=d; cb(); })
      .catch(function(){ dict={}; cb(); });
  }
  function done(){ ROOT.classList.remove('i18n-wait'); }
  function setLang(l, save){
    var sk=document.querySelector('.a11y-skip'); if(sk) sk.textContent=l==='en'?'Skip to content':'Vai al contenuto';
    lang=l; ROOT.lang=l; ROOT.setAttribute('data-lang', l);
    if(save){ try{ localStorage.setItem(KEY, l); }catch(e){} }
    if(l==='en'){ loadDict(function(){ translateAll(); watch(true); done(); fitSoon(); fixSplit(); }); }
    else { watch(false); restore(); done(); fixSplit(); }
  }

  var FLAG_GB='<svg viewBox="0 0 60 30" aria-hidden="true"><clipPath id="i18gbc"><path d="M0,0v30h60V0z"/></clipPath><clipPath id="i18gbt"><path d="M30,15h30v15zv15H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#i18gbc)"><path d="M0,0v30h60V0z" fill="#012169"/><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" clip-path="url(#i18gbt)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></g></svg>';
  var FLAG_IT='<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>';
  function addButton(){
    if(document.getElementById('langBtn')) return;   // la pagina VIGIL ha già il suo
    var b=document.createElement('button');
    b.type='button'; b.className='langbtn'; b.id='langBtn'; b.setAttribute('data-noi18n','');
    b.setAttribute('aria-label','Italiano / English');
    b.innerHTML='<span class="lb-it">'+FLAG_GB+'<b lang="en">English</b></span><span class="lb-en">'+FLAG_IT+'<b lang="it">Italiano</b></span>';
    var inner=document.querySelector('nav .nav-inner');
    if(inner){
      var links=inner.querySelector('.nav-links'), back=inner.querySelector('.nav-back');
      if(links) inner.insertBefore(b, links.nextSibling);
      else if(back) inner.insertBefore(b, back);
      else inner.appendChild(b);
    } else { b.classList.add('float'); document.body.appendChild(b); }
    b.addEventListener('click', function(){ setLang(lang==='en'?'it':'en', true); });
  }

  /* Pulsante «Home» nel menu delle pagine interne (21 dicembre 2026).
     data-noi18n: non entra nel dizionario e non cambia le chiavi del blocco. */
  function addHome(){
    var p=location.pathname; if(p==='/'||/\/index\.html$/.test(p)) return;
    var links=document.querySelector('nav .nav-links'); if(!links) return;
    var a=links.querySelector('a'); if(a && a.getAttribute('href')==='/' ) return;
    var h=document.createElement('a'); h.href='/'; h.className='nav-home'; h.textContent='Home'; h.setAttribute('data-noi18n','');
    links.insertBefore(h, links.firstChild);
  }
  /* Menu senza sovrapposizioni (21 dicembre 2026): se «Associati», il selettore di lingua o le voci
     non entrano nella barra, nasconde una voce alla volta, dalla meno importante (l'ultima),
     lasciando per ultime «Home» e la pagina attiva. Si ricalcola al cambio di misura e di lingua. */
  function fitNav(){
    var inner=document.querySelector('nav .nav-inner'); if(!inner) return;
    var links=inner.querySelector('.nav-links'), cta=inner.querySelector('.nav-cta'), lb=document.getElementById('langBtn'), logo=inner.querySelector('.nav-logo'), ab=inner.querySelector('.a11b');
    if(!links) return;
    [].forEach.call(links.querySelectorAll('.nfit'), function(x){ x.classList.remove('nfit'); });
    var bg=inner.querySelector('.am-burger'); if((bg && bg.offsetParent) || window.matchMedia('(max-width:860px)').matches) return;   // telefono: le voci sono nel menu a tendina
    function R(e){ return e && e.offsetParent ? e.getBoundingClientRect() : null; }
    function bad(){
      var W=document.documentElement.clientWidth, c=R(cta), l=R(lb), g=R(logo), all=[].slice.call(links.children).map(R).filter(Boolean);
      if(l && l.right>W-2) return true;
      var ar=R(ab); if(ar && ar.right>W-2) return true;
      if(c && l && c.right>l.left-8 && c.left<l.right) return true;
      if(c && c.right>W-2) return true;
      if(g && all.length && all[0].left<g.right+12) return true;
      for(var i=1;i<all.length;i++){ if(all[i].top<all[i-1].bottom && all[i].left<all[i-1].right) return true; }
      if(links.scrollWidth>links.clientWidth+2) return true;
      return false;
    }
    var order=[].slice.call(links.querySelectorAll('a:not(.nav-cta), button:not(.langbtn)')).filter(function(x){ return x.offsetParent; });
    var cand=order.filter(function(x){ return !x.classList.contains('nav-home') && !x.classList.contains('nav-a11y') && !x.classList.contains('active') && x.getAttribute('aria-current')!=='page'; }).reverse();
    cand=cand.concat(order.filter(function(x){ return x.classList.contains('active') || x.getAttribute('aria-current')==='page'; }), order.filter(function(x){ return x.classList.contains('nav-a11y'); }), order.filter(function(x){ return x.classList.contains('nav-home'); }));
    for(var i=0;i<cand.length && bad();i++) cand[i].classList.add('nfit');
  }
  /* Contrasto (WCAG 1.4.3, 21 dicembre 2026): i testi in rosso o in grigio chiaro sono resi
     leggibili sul fondo che hanno davvero sotto. Rosso: #D0293A sui fondi chiari, #FF7A84 sui fondi
     blu notte. Grigio su blu notte: #A7B1BC. Non tocca i marchi (la Q di ANIQRC, il punto di VIGIL). */
  function lum(c){ if(c&&c[0]==='#') c='rgb('+[1,3,5].map(function(i){ return parseInt(c.substr(i,2),16); }).join(',')+')'; var m=(c||'').match(/[\d.]+/g); if(!m) return 1; var v=m.slice(0,3).map(function(x){ x=x/255; return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4); }); return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]; }
  function bgOf(e){ var layers=[]; for(var a=e;a&&a.nodeType===1;a=a.parentElement){ var s=getComputedStyle(a); if(s.backgroundImage!=='none' && !/gradient/.test(s.backgroundImage)) return null; var m=s.backgroundColor.match(/[\d.]+/g); if(!m) continue; var al=m.length<4?1:+m[3]; if(al>0){ layers.push([+m[0],+m[1],+m[2],al]); if(al>=0.99) break; } }
    var c=[255,255,255]; for(var i=layers.length-1;i>=0;i--){ var L=layers[i]; c=[0,1,2].map(function(k){ return L[3]*L[k]+(1-L[3])*c[k]; }); } return 'rgb('+c.map(Math.round).join(',')+')'; }
  function ratio(a,b){ var x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
  var REDS=/^rgba?\((230, 57, 70|208, 41, 58|255, 122, 132|192, 32, 46)[,)]/;
  var FIXED=[];
  function fixContrast(){
    if(ROOT.classList.contains('a11y-hc')){ FIXED.forEach(function(e){ e.style.removeProperty('color'); delete e.__fixC; }); FIXED=[]; return; }  // contrasto elevato: decide il pannello
    var all=document.body.querySelectorAll('*');
    for(var i=0;i<all.length;i++){
      var e=all[i]; if(e.closest('.nav-logo,.site-logo,.ht-mark,.mh-title,.jnav-mark,svg,.lgp-brand,.vsn-dot,.nb-dot')) continue;
      var has=false; for(var n=e.firstChild;n;n=n.nextSibling){ if(n.nodeType===3 && /\S/.test(n.nodeValue)){ has=true; break; } } if(!has) continue;
      var s=getComputedStyle(e), c=s.color; if(e.__fixC){ if(c===e.__fixC) continue; }
      var bg=bgOf(e); if(!bg) continue;
      var dark=lum(bg)<0.18, size=parseFloat(s.fontSize), big=size>=24 || (size>=18.66 && +s.fontWeight>=700), need=big?3:4.5;
      var m=c.match(/[\d.]+/g); if(!m) continue; var al=m[3]!==undefined?+m[3]:1; if(al<0.3) continue;   // quasi trasparenti: decorativi
      var bm=bg.match(/[\d.]+/g), mix='rgb('+[0,1,2].map(function(k){ return Math.round(al*m[k]+(1-al)*bm[k]); }).join(',')+')';
      var R=+m[0],G=+m[1],B=+m[2], reddish=R>150 && R-G>50 && R-B>40, grey=(Math.max(R,G,B)-Math.min(R,G,B))<40;
      if(!REDS.test(c) && ratio(mix,bg)>=need) continue;
      var cand=(REDS.test(c)||reddish) ? (dark?['#FF7A84','#FF9AA2','#FFC2C7']:['#D0293A','#B01C2A','#8E1420']) : grey ? (dark?['#A7B1BC','#C9D1DA']:['#5A6573','#3D4752']) : null;
      if(!cand) continue;
      for(var k=0;k<cand.length;k++){ if(ratio(cand[k],bg)>=need){ e.style.setProperty('color',cand[k],'important'); e.__fixC=getComputedStyle(e).color; FIXED.push(e); break; } }
    }
  }
  /* «Vai al contenuto» (WCAG 2.4.1) e titoli senza salti di livello (WCAG 1.3.1), 21 dicembre 2026 */
  function skipLink(){
    if(document.querySelector('.a11y-skip, a.skip')) return;
    var t=document.querySelector('main') || (function(){ var n=document.querySelector('nav'); var x=n&&n.nextElementSibling; while(x && (x.matches('.newsbar,script,style,.am-backdrop,nav') || !x.offsetHeight)) x=x.nextElementSibling; return x; })();
    if(!t) return; if(!t.id) t.id='contenuto'; if(!t.hasAttribute('tabindex')) t.setAttribute('tabindex','-1');
    var a=document.createElement('a'); a.className='a11y-skip'; a.href='#'+t.id; a.setAttribute('data-noi18n','');
    a.textContent=ROOT.lang==='en'?'Skip to content':'Vai al contenuto';
    document.body.insertBefore(a, document.body.firstChild);
  }
  function fixHeadings(){
    var hs=document.querySelectorAll('h1,h2,h3,h4,h5,h6'), prev=0;
    for(var i=0;i<hs.length;i++){ var h=hs[i]; if(h.closest('[aria-hidden="true"]')) continue;
      var lv=+h.tagName[1]; if(h.hasAttribute('data-lv')) lv=+h.getAttribute('data-lv'); else h.setAttribute('data-lv',lv);
      if(prev && lv>prev+1){ h.setAttribute('aria-level', prev+1); lv=prev+1; } else h.removeAttribute('aria-level');
      prev=lv; }
  }
  /* Titoli animati parola per parola (.fx-title): i lettori di schermo li leggevano a pezzi («Una. sola.
     comunità…»). Il titolo intero va in un testo nascosto (.sr-only), le parole animate sono nascoste ai lettori (21 dic 2026). */
  function fixSplit(){
    [].forEach.call(document.querySelectorAll('.fx-title'), function(el){
      var sr=el.querySelector('.sr-only[data-a11y]');
      if(!sr){ sr=document.createElement('span'); sr.className='sr-only'; sr.setAttribute('data-noi18n',''); sr.setAttribute('data-a11y',''); el.insertBefore(sr, el.firstChild); }
      var c=el.cloneNode(true), x=c.querySelector('.sr-only[data-a11y]'); if(x) x.remove(); [].forEach.call(c.querySelectorAll('br'), function(b){ b.replaceWith(' '); });
      var t=c.textContent.replace(/\s+/g,' ').trim();
      if(sr.textContent!==t) sr.textContent=t;
      [].forEach.call(el.querySelectorAll('.fx-w:not([aria-hidden])'), function(w){ w.setAttribute('aria-hidden','true'); });
    });
    [].forEach.call(document.querySelectorAll('.arrow:not([aria-hidden]), .ht-go:not([aria-hidden]), .tg-n:not([aria-hidden]), .ic:not([aria-hidden]), .ac-ic:not([aria-hidden])'), function(a){ a.setAttribute('aria-hidden','true'); });
  }
  var fcT=null; function fixSoon(){ clearTimeout(fcT); fcT=setTimeout(function(){ fixContrast(); fixSplit(); },120); }
  var fitT=null; function fitSoon(){ clearTimeout(fitT); fitT=setTimeout(fitNav,60); }
  (function(){ var st=document.createElement('style'); st.textContent='nav .nav-links .nfit{display:none!important}nav .nav-inner{gap:12px}nav .langbtn{flex:0 0 auto;margin-left:16px!important}nav .nav-cta{flex:0 0 auto}body.vis nav .am-burger{color:#fff;border-color:rgba(255,255,255,.35)}@media (max-width:860px){nav.am .nav-inner .nav-links>a:not(.nav-cta):not(.nfit){display:flex!important}body.vis nav.am .nav-links{background:#0A1220;border-color:rgba(255,255,255,.1)}body.vis nav.am .nav-links>a{display:flex!important;color:#EAF1F8;border-bottom-color:rgba(255,255,255,.08)}body.vis nav.am .nav-links>a.active{color:#3EE0F2}}'; document.head.appendChild(st); })();

  /* Selettore di lingua alla prima visita della home (21 dicembre 2026): compare una sola volta,
     sopra il sito sfocato; la scelta è salvata in «aniqrc-lang». Non compare con ?lang=… */
  function askLang(){
    var css='.lgp{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:20px;background:rgba(18,38,58,.28);backdrop-filter:blur(16px) saturate(120%);-webkit-backdrop-filter:blur(16px) saturate(120%);font-family:Inter,system-ui,sans-serif}'+
'.lgp-card{position:relative;width:min(460px,100%);background:#fff;padding:34px 32px 26px;box-shadow:0 30px 80px rgba(8,18,30,.35)}'+
'.lgp-card::before{content:"";position:absolute;left:32px;top:-6px;width:84px;height:6px;background:#E63946}'+
'.lgp-brand{display:flex;align-items:center;gap:11px;margin-bottom:22px}.lgp-brand img{width:34px;height:34px}.lgp-brand b{font-family:"Bricolage Grotesque",Inter,sans-serif;font-weight:800;font-size:20px;color:#12263A;letter-spacing:-.02em}.lgp-brand b i{font-style:normal;color:#E63946}'+
'.lgp-k{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#5A6573;margin-bottom:14px}'+
'.lgp-opt{display:flex;align-items:center;gap:16px;width:100%;text-align:left;background:#fff;border:1.5px solid #D6D9DE;padding:16px 18px;margin-top:12px;cursor:pointer;font:inherit;color:#12263A;transition:border-color .2s,background .2s,transform .2s}'+
'.lgp-opt:hover,.lgp-opt:focus-visible{border-color:#12263A;background:#F7F9FC;transform:translateX(3px);outline:none}'+
'.lgp-opt svg{width:42px;height:28px;flex:0 0 auto;box-shadow:0 0 0 1px rgba(18,38,58,.15)}'+
'.lgp-opt span{flex:1}.lgp-opt b{display:block;font-size:17px;font-weight:600;line-height:1.25}.lgp-opt small{display:block;font-size:13px;color:#5A6573;margin-top:2px}'+
'.lgp-opt em{font-style:normal;font-size:18px;color:#12263A}'+
'.lgp-n{margin-top:18px;font-size:12px;color:#5A6573;line-height:1.5}'+'html.lgp-lock,html.lgp-lock body{overflow:hidden}';
    var IT=FLAG_IT, GB=FLAG_GB;
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    var d=document.createElement('div'); d.className='lgp'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
    d.setAttribute('aria-label','Lingua del sito · Site language'); d.setAttribute('data-noi18n','');
    d.innerHTML='<div class="lgp-card"><div class="lgp-brand"><img src="favicon.svg?v=3" alt=""><b>ANI<i>Q</i>RC</b></div><div class="lgp-k">Lingua · Language</div>'+
'<button class="lgp-opt" data-lang="it">'+IT+'<span><b>Desideri il sito in italiano?</b><small>Entra in italiano</small></span><em aria-hidden="true">→</em></button>'+
'<button class="lgp-opt" data-lang="en" lang="en">'+GB+'<span><b>Would you like the site in English?</b><small>Continue in English</small></span><em aria-hidden="true">→</em></button>'+
'<p class="lgp-n">Puoi cambiare lingua in ogni momento con la bandierina in alto. · You can switch language at any time with the flag at the top.</p></div>';
    var bg=[].filter.call(document.body.children,function(n){ return !n.inert; });
    bg.forEach(function(n){ n.inert=true; });
    document.body.appendChild(d); ROOT.classList.add('lgp-lock');
    function pick(l){ bg.forEach(function(n){ n.inert=false; }); setLang(l, true); ROOT.classList.remove('lgp-lock'); d.remove(); document.removeEventListener('keydown', key, true); setTimeout(fitNav,120);
      var sk=document.querySelector('.a11y-skip')||document.querySelector('h1'); if(sk){ if(!sk.matches('a,button')) sk.setAttribute('tabindex','-1'); sk.focus({preventScroll:true}); } }
    function key(e){
      if(e.key==='Escape'){ pick('it'); return; }
      if(e.key==='Tab'){ var o=d.querySelectorAll('.lgp-opt'), i=[].indexOf.call(o, document.activeElement);
        e.preventDefault(); o[(i<0?0:(i+(e.shiftKey?o.length-1:1))%o.length)].focus(); }
    }
    [].forEach.call(d.querySelectorAll('.lgp-opt'), function(b){ b.addEventListener('click', function(){ pick(b.getAttribute('data-lang')); }); });
    document.addEventListener('keydown', key, true);
    var f=d.querySelector('.lgp-opt'); if(f) f.focus({preventScroll:true});
  }
  window.__aniqrcI18n={ collect:collect, hash:h, setLang:setLang, fix:fixContrast };
  function start(){
    if(document.querySelector('[data-l]') && document.getElementById('langBtn')){ done(); return; } // VIGIL: bilingue nativa
    addHome(); addButton();
    if(!document.querySelector('script[src*="aniqrc-a11y.js"]')){ var sa=document.createElement('script'); sa.src='/aniqrc-a11y.js?v=1'; sa.defer=true; document.head.appendChild(sa); }
    var q=(location.search.match(/[?&]lang=(it|en)/)||[])[1], saved=null;
    try{ saved=localStorage.getItem(KEY)||localStorage.getItem('vigil-lang'); }catch(e){}
    setLang(q || saved || 'it', !!q);
    skipLink();
    var p=location.pathname; if(!q && !saved && (p==='/'||/\/index\.html$/.test(p))) askLang();
    fitNav(); window.addEventListener('resize', fitSoon); window.addEventListener('load', fitSoon);
    fixHeadings(); fixContrast(); fixSplit(); window.addEventListener('load', fixSoon);
    if(window.MutationObserver) new MutationObserver(fixSoon).observe(document.body,{childList:true,subtree:true});
    if(window.MutationObserver) new MutationObserver(fixSoon).observe(ROOT,{attributes:true,attributeFilter:['class']});
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitSoon);
    var b=document.getElementById('langBtn'); if(b) b.addEventListener('click', function(){ setTimeout(fitNav,120); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
