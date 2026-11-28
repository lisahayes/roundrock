(function(){
  var d=document.documentElement;d.classList.remove('no-js');
  var BP=768,drawer=document.getElementById('mob-drawer'),ov=document.getElementById('mob-overlay'),open=document.getElementById('burger'),close=document.getElementById('md-close');
  function setOpen(on){if(!drawer)return;d.classList.toggle('mob-open',on);d.classList.toggle('lock',on);drawer.setAttribute('aria-hidden',on?'false':'true');if(open)open.setAttribute('aria-expanded',on?'true':'false');if(on&&close)close.focus();}
  if(open)open.addEventListener('click',function(){setOpen(true);});
  if(close)close.addEventListener('click',function(){setOpen(false);});
  if(ov)ov.addEventListener('click',function(){setOpen(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
  window.addEventListener('resize',function(){if(window.innerWidth>=BP)setOpen(false);});
  var items=document.querySelectorAll('.faq-item');
  items.forEach(function(it){var b=it.querySelector('.faq-q'),p=it.querySelector('.faq-a');if(!b||!p)return;
    b.addEventListener('click',function(){var on=!it.classList.contains('open');it.classList.toggle('open',on);b.setAttribute('aria-expanded',on?'true':'false');p.style.maxHeight=on?p.scrollHeight+'px':'0px';});});
})();
