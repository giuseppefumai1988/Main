/* ANIQRC — sfondi mensili (11 dicembre 2026).
   Ogni numero di VISIONE ha la sua immagine di sfondo, presa dalla foto di copertina.
   · pagina VISIONE: a ogni nuovo accesso (nuova sessione del browser) cambia sfondo,
     ruotando fra le immagini dell'archivio dei numeri; il primo accesso mostra quello del mese;
   · pagina VIGIL e banda VISIONE della home: sempre lo sfondo del mese in corso
     (se il mese non ha ancora un numero, resta l'ultimo disponibile).
   NUOVO NUMERO: aggiungere una riga a SFONDI (m = anno-mese, d = immagine larga,
   mo = immagine verticale per telefono, c = autore della foto su Unsplash, n = descrizione).
   © ANIQRC */
(function(){
  var SFONDI = [
    { m:'2026-11', d:'visione-hero.jpg', mo:'visione-hero-m.jpg', c:'Sarmat Batagov',
      n:'Incrocio di Shibuya, Tokyo, visto dall’alto di notte', nEn:'Shibuya crossing, Tokyo, seen from above at night' },
    { m:'2026-12', d:'visione-sfondo-2026-12.jpg', mo:'visione-sfondo-2026-12-m.jpg', c:'Jr Korpa',
      n:'Luci rosa e viola su un vetro, dicembre 2026', nEn:'Pink and purple lights on a glass pane, December 2026' }
  ];
  function lingua(){ try{ return (localStorage.getItem('aniqrc-lang')==='en' || /[?&]lang=en/.test(location.search)) ? 'en' : 'it'; }catch(e){ return 'it'; } }
  function mese(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2); }
  function delMese(){ var k=mese(), r=SFONDI[0]; SFONDI.forEach(function(s){ if(s.m<=k) r=s; }); return r; }
  function indiceMese(){ return SFONDI.indexOf(delMese()); }
  function scelto(ruota){
    if(!ruota) return delMese();
    var i;
    try{
      var s=sessionStorage.getItem('aniqrc-sfondo-s');
      if(s!==null && SFONDI[+s]) i=+s;
      else{
        var u=localStorage.getItem('aniqrc-sfondo-u');
        i = (u===null || !SFONDI[+u]) ? indiceMese() : (+u+1)%SFONDI.length;
        localStorage.setItem('aniqrc-sfondo-u', String(i));
        sessionStorage.setItem('aniqrc-sfondo-s', String(i));
      }
    }catch(e){ i=indiceMese(); }
    return SFONDI[i];
  }
  function url(s){ return (window.matchMedia && matchMedia('(max-width:760px)').matches) ? s.mo : s.d; }
  var modo = document.currentScript && document.currentScript.getAttribute('data-modo');
  var s = scelto(modo==='ruota');

  var hero = document.querySelector('.v-hero .bg');
  if(hero){
    hero.style.backgroundImage = 'url("'+url(s)+'")';
    hero.setAttribute('aria-label', lingua()==='en' ? s.nEn : s.n);
    var box = hero.parentNode;
    var c = document.querySelector('.v-hero .v-credit');
    if(!c && box){ c=document.createElement('div'); c.className='v-credit'; box.appendChild(c); }
    if(c){
      c.setAttribute('data-noi18n','');
      c.textContent = (lingua()==='en' ? 'Photo by ' : 'Foto di ') + s.c + (lingua()==='en' ? ' on Unsplash' : ' su Unsplash');
    }
  }
  var home = document.querySelector('.vsn-bg');
  if(home){
    home.style.backgroundImage = 'linear-gradient(90deg, #04080F 0%, rgba(4,8,15,.92) 40%, rgba(4,8,15,.55) 100%), url("'+url(s)+'")';
  }
  var band = document.querySelector('.band');
  if(band){ band.style.backgroundImage = 'url("'+url(s)+'")'; }
})();
