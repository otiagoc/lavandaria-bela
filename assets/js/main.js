(function(){
  var d=document,b=d.body;
  b.classList.remove('no-js');

  // Header on scroll
  var h=d.querySelector('.site-header');
  function onScroll(){h.classList.toggle('scrolled',window.scrollY>20)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  // Mobile menu
  var bt=d.querySelector('.burger');
  if(bt){bt.addEventListener('click',function(){
    var o=b.classList.toggle('menu-open');bt.setAttribute('aria-expanded',o);
  });
  d.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('menu-open');bt.setAttribute('aria-expanded',false)})});}

  // Reveal on scroll
  var els=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(e){io.observe(e)});
  } else els.forEach(function(e){e.classList.add('in')});

  // Bubbles
  var bw=d.querySelector('.bubbles');
  if(bw && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(var i=0;i<14;i++){
      var s=d.createElement('span'),z=12+Math.random()*46;
      s.style.width=s.style.height=z+'px';
      s.style.left=(Math.random()*100)+'%';
      s.style.animationDuration=(12+Math.random()*14)+'s';
      s.style.animationDelay=(-Math.random()*20)+'s';
      bw.appendChild(s);
    }
  }

  // Tabs
  d.querySelectorAll('[role="tablist"]').forEach(function(tl){
    var tabs=[].slice.call(tl.querySelectorAll('[role="tab"]'));
    function sel(t){
      tabs.forEach(function(x){
        var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;
        d.getElementById(x.getAttribute('aria-controls')).hidden=!on;
      });
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){sel(t);if(window.innerWidth<=640){var pn=d.getElementById(t.getAttribute('aria-controls'));var y=pn.getBoundingClientRect().top+window.scrollY-104;window.scrollTo({top:y,behavior:'smooth'})}});
      t.addEventListener('keydown',function(e){
        var k=e.key,n=null;
        if(k==='ArrowDown'||k==='ArrowRight')n=tabs[(i+1)%tabs.length];
        if(k==='ArrowUp'||k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
        if(n){e.preventDefault();sel(n);n.focus()}
      });
    });
  });

  // Contact form
  var f=d.getElementById('form-contacto');
  if(f){
    var note=f.querySelector('.form-note');
    var q=new URLSearchParams(location.search);
    if(q.get('enviado')==='1'){note.className='form-note ok';note.textContent='Obrigado! Recebemos o seu pedido e entraremos em contacto brevemente.'}
    if(q.get('enviado')==='0'){note.className='form-note err';note.textContent='Não foi possível enviar. Por favor, ligue-nos ou tente novamente.'}
    f.addEventListener('submit',function(e){
      if(!window.fetch)return;
      e.preventDefault();
      var btn=f.querySelector('button[type="submit"]');btn.disabled=true;btn.style.opacity=.7;
      fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}})
      .then(function(r){return r.json()})
      .then(function(j){
        if(j.ok){note.className='form-note ok';note.textContent='Obrigado! Recebemos o seu pedido e entraremos em contacto brevemente.';f.reset()}
        else{note.className='form-note err';note.textContent=j.msg||'Verifique os campos e tente novamente.'}
      })
      .catch(function(){note.className='form-note err';note.textContent='Não foi possível enviar. Por favor, ligue-nos ou tente novamente.'})
      .finally(function(){btn.disabled=false;btn.style.opacity=1;note.scrollIntoView({behavior:'smooth',block:'center'})});
    });
  }

  var y=d.getElementById('ano');if(y)y.textContent=new Date().getFullYear();
})();
