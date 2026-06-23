/* TaxMech — site interactions */
(function(){
  'use strict';
  document.addEventListener('DOMContentLoaded', function(){

    // Mobile nav
    var burger=document.getElementById('burger'), nav=document.getElementById('nav');
    if(burger&&nav){
      burger.addEventListener('click',function(){
        var open=nav.classList.toggle('is-open');
        burger.classList.toggle('is-open',open);
        burger.setAttribute('aria-expanded',open?'true':'false');
      });
      nav.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click',function(){
          nav.classList.remove('is-open');burger.classList.remove('is-open');
          burger.setAttribute('aria-expanded','false');
        });
      });
    }

    // Sticky header shadow
    var header=document.getElementById('header');
    if(header){
      var onScroll=function(){header.classList.toggle('is-scrolled',window.scrollY>12);};
      onScroll();window.addEventListener('scroll',onScroll,{passive:true});
    }

    // Reveal
    var reveals=document.querySelectorAll('.reveal');
    if('IntersectionObserver' in window && reveals.length){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}});
      },{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
      reveals.forEach(function(el){io.observe(el);});
    }else{reveals.forEach(function(el){el.classList.add('is-visible');});}

    // Stat counters
    var stats=document.querySelectorAll('.stat__num');
    if('IntersectionObserver' in window && stats.length){
      var co=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting)return;
          var el=e.target, suf=el.querySelector('span'), suffix=suf?suf.outerHTML:'';
          var target=parseInt(el.textContent,10)||0, cur=0, step=Math.max(1,Math.ceil(target/40));
          (function tick(){cur+=step;if(cur>=target)cur=target;el.innerHTML=cur+suffix;if(cur<target)requestAnimationFrame(tick);})();
          co.unobserve(el);
        });
      },{threshold:0.5});
      stats.forEach(function(el){co.observe(el);});
    }

    // Contact form — sends to hello@taxmech.co.uk via Formspree
    var form=document.getElementById('contactForm');
    if(form){
      form.addEventListener('submit',function(e){
        e.preventDefault();
        var note=document.getElementById('formNote');
        var btn=form.querySelector('button[type="submit"]');
        var origText=btn.textContent;
        btn.disabled=true;
        btn.textContent='Sending…';
        fetch('https://formspree.io/f/YOUR_FORM_ID',{
          method:'POST',
          body:new FormData(form),
          headers:{'Accept':'application/json'}
        })
        .then(function(res){
          btn.disabled=false;
          btn.textContent=origText;
          if(res.ok){
            if(note){note.classList.add('is-show');}
            form.reset();
            if(note){note.scrollIntoView({behavior:'smooth',block:'center'});}
          }else{
            alert('Something went wrong. Please email us directly at hello@taxmech.co.uk');
          }
        })
        .catch(function(){
          btn.disabled=false;
          btn.textContent=origText;
          alert('Network error. Please email us directly at hello@taxmech.co.uk');
        });
      });
    }

  });
})();
