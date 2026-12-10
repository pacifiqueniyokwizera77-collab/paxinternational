document.documentElement.classList.add('js');(function(){var t=document.querySelector('.scroll-tri');if(!t)return;if(!('IntersectionObserver'in window)){t.classList.add('vu');return}var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){t.classList.add('vu');o.disconnect()}},{threshold:.2});o.observe(t)})();
(function(){var h=document.querySelector('header.nav'),b=document.querySelector('.burger');if(!h||!b)return;
b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('.mnav a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open')})});})();
