(function(){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.fade').forEach(function(b){var l=b.querySelectorAll('.fd'),i=0;setInterval(function(){l.forEach(function(x){x.classList.remove('on')});i=(i+1)%(l.length+1);if(i)l[i-1].classList.add('on')},5000)});})();
(function(){var f=document.getElementById('f');if(f){var v=document.getElementById('valor');
if(v)v.addEventListener('input',function(){var d=v.value.replace(/\D/g,'').slice(0,9);v.value=d?'R$ '+Number(d).toLocaleString('pt-BR'):'';});
f.addEventListener('submit',function(ev){ev.preventDefault();var l=[f.dataset.intro];
[['nome','Nome'],['bem','Interesse'],['valor','Crédito aproximado'],['loja','Loja']].forEach(function(c){var el=document.getElementById(c[0]);if(el&&el.value.trim())l.push(c[1]+': '+el.value.trim());});
var u='https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(l.join('\n'));var w=window.open(u,'_blank');if(w){w.opener=null;}else{location.href=u;}});}})();