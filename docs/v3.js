/* Praxis Advisory — v3 shared scripts for sub-pages */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav=document.getElementById('nav');
  function onScroll(){if(nav)nav.classList.toggle('scrolled',window.scrollY>40)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* language toggle (same key as the main site) */
  var currentLang='zh';
  try{currentLang=localStorage.getItem('praxis-lang')||'zh'}catch(e){}
  function applyLang(){
    document.body.classList.toggle('lang-en',currentLang==='en');
    var b=document.getElementById('langBtn');
    if(b)b.textContent=currentLang==='zh'?'EN':'中文';
    document.documentElement.lang=currentLang==='zh'?'zh-CN':'en';
  }
  window.toggleLang=function(){
    currentLang=currentLang==='zh'?'en':'zh';
    try{localStorage.setItem('praxis-lang',currentLang)}catch(e){}
    applyLang();
  };
  applyLang();

  /* mobile menu */
  var navToggle=document.getElementById('navToggle');
  var navLinks=document.getElementById('navLinks');
  if(navToggle&&navLinks){
    navToggle.addEventListener('click',function(){
      var open=navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded',open);
    });
  }

  /* reveal on scroll */
  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
    },{threshold:.12});
    items.forEach(function(el){io.observe(el)});
  }else{
    items.forEach(function(el){el.classList.add('in')});
  }

  /* odometer numbers */
  var ODO_H=1.05;
  function buildOdo(el){
    if(el.dataset.odoBuilt)return;
    el.dataset.odoBuilt='1';
    var prefix=el.dataset.prefix||'',suffix=el.dataset.suffix||'';
    var groups=el.dataset.range?el.dataset.range.split(','):[String(el.dataset.count||'0')];
    var sep=el.dataset.sep||'–';
    el.setAttribute('aria-label',prefix+groups.join(sep)+suffix);
    el.textContent='';
    function addText(t){var s=document.createElement('span');s.textContent=t;s.setAttribute('aria-hidden','true');el.appendChild(s);}
    if(prefix)addText(prefix);
    groups.forEach(function(g,i){
      if(i>0){var sp=document.createElement('span');sp.className='odo-sep';sp.textContent=sep;sp.setAttribute('aria-hidden','true');el.appendChild(sp);}
      g.split('').forEach(function(ch){
        var d=document.createElement('span');d.className='odo-d';d.setAttribute('aria-hidden','true');
        var strip=document.createElement('span');strip.className='odo-s';
        for(var n=0;n<10;n++){var x=document.createElement('span');x.textContent=String(n);strip.appendChild(x);}
        strip.dataset.digit=ch;
        d.appendChild(strip);el.appendChild(d);
      });
    });
    if(suffix)addText(suffix);
  }
  function countEl(el){
    if(el.dataset.counted)return;
    el.dataset.counted='1';
    var strips=el.querySelectorAll('.odo-s');
    if(reduce){
      [].forEach.call(strips,function(s){s.style.transition='none';s.style.transform='translateY('+(-ODO_H*(+s.dataset.digit))+'em)'});
      return;
    }
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        [].forEach.call(strips,function(s,i){
          s.style.transitionDelay=(i*0.07)+'s';
          s.style.transform='translateY('+(-ODO_H*(+s.dataset.digit))+'em)';
        });
      });
    });
  }
  var counters=[].slice.call(document.querySelectorAll('[data-count],[data-range]'));
  counters.forEach(buildOdo);
  if('IntersectionObserver' in window){
    var co=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting)return;
        countEl(en.target);co.unobserve(en.target);
      });
    },{threshold:.45});
    counters.forEach(function(el){co.observe(el)});
  }else{
    counters.forEach(countEl);
  }

  /* FAQ accordion */
  document.addEventListener('click',function(e){
    if(!e.target.closest)return;
    var q=e.target.closest('.faq-q');
    if(q){
      var item=q.parentElement;
      q.setAttribute('aria-expanded',item.classList.toggle('open'));
    }
  });

  /* footer year */
  var year=document.getElementById('year');
  if(year){year.textContent=new Date().getFullYear();}
})();
