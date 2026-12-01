function setSize(s){document.body.setAttribute('data-text-size',s);var m={small:'14px',normal:'16px',large:'19px'};document.documentElement.style.fontSize=m[s];}
document.addEventListener('click',function(e){
  var b=e.target.closest('.fixed-font-size-wrap > ul > li:first-child, .ico-text-size');
  if(b){var w=document.querySelector('.fixed-font-size-wrap');if(w)w.classList.toggle('on');}
  var m=e.target.closest('.btn-all-menu, .ico-menu, .btn-menu');
  if(m){var g=document.querySelector('.gnb-wrap, .all-menu-wrap, nav');if(g)g.classList.toggle('on');}
});
