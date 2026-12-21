(function(){
var K='ns_cookie_choice';
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function set(v){try{localStorage.setItem(K,v)}catch(e){}}
function upd(v){if(window.gtag)gtag('consent','update',{analytics_storage:v==='yes'?'granted':'denied'})}
var c=get();
if(c){upd(c);return}
var css='#nsck{position:fixed;left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;justify-content:center;pointer-events:none}'+
'#nsck .b{pointer-events:auto;max-width:640px;width:100%;box-sizing:border-box;background:#242a3c;color:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 18px 50px rgba(20,24,40,.35);display:flex;gap:14px;align-items:center;flex-wrap:wrap;font:500 14px/1.5 Inter,system-ui,sans-serif;transform:translateY(30px);opacity:0;animation:nsin .5s .6s cubic-bezier(.2,.8,.2,1) forwards}'+
'#nsck p{margin:0;flex:1 1 260px;min-width:0;color:#d6d9e4}#nsck p b{color:#fff}#nsck a{color:#ff8a94;text-decoration:underline}'+
'#nsck .r{display:flex;gap:8px;flex:0 0 auto}#nsck button{min-height:44px;padding:0 20px;border-radius:999px;border:1.5px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px Inter,system-ui,sans-serif;cursor:pointer;transition:transform .15s,background .2s}'+
'#nsck button:hover{transform:translateY(-2px);background:rgba(255,255,255,.1)}#nsck button.y{background:#e23744;border-color:#e23744}#nsck button.y:hover{background:#f04a58}#nsck button:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'#nsck.o .b{animation:nsout .3s forwards}@keyframes nsin{to{transform:none;opacity:1}}@keyframes nsout{to{transform:translateY(30px);opacity:0}}'+
'@media(max-width:520px){#nsck .r{width:100%}#nsck .r button{flex:1}}@media(prefers-reduced-motion:reduce){#nsck .b{animation:none;transform:none;opacity:1}#nsck button{transition:none}}';
function show(){
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
var d=document.createElement('div');d.id='nsck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie notice');
d.innerHTML='<div class="b"><p><b>Cookies.</b> This site uses Google Analytics to count visits and see which pages are read. No personal details are collected by me. You can accept or decline.</p><div class="r"><button type="button" data-v="no">Decline</button><button type="button" class="y" data-v="yes">Accept</button></div></div>';
d.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;set(v);upd(v);d.classList.add('o');setTimeout(function(){d.remove()},320)});
document.body.appendChild(d)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})();
