(function(){var id=document.documentElement.dataset.metrika;if(!id)return;var k='cookie-choice',c=document.getElementById('cookie'),i=document.getElementById('cookie-i');
function load(){if(window.ym)return;(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');ym(+id,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});}
function get(){try{return localStorage.getItem(k)}catch(e){return null}}function set(v){try{localStorage.setItem(k,v)}catch(e){}}
function show(){c.hidden=false;i.hidden=true}function hide(){c.hidden=true;i.hidden=false}
c.querySelector('[data-yes]').onclick=function(){set('yes');load();hide()};c.querySelector('[data-no]').onclick=function(){set('no');hide()};i.onclick=show;
var v=get();if(v==='yes'){load();hide()}else if(v==='no')hide();else show();})();
