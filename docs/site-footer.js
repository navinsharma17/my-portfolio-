(function(){var t=document.getElementById('fxtop');if(!t)return;function s(){t.classList.toggle('on',scrollY>700)}
addEventListener('scroll',s,{passive:true});s();
t.addEventListener('click',function(){scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})})();
