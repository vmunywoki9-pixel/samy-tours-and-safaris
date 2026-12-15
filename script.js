
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.querySelector('.menu-btn'),nav=document.querySelector('nav');
 if(btn&&nav)btn.addEventListener('click',()=>{nav.classList.toggle('open');btn.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
 document.querySelectorAll('[data-enquiry-form]').forEach(form=>form.addEventListener('submit',e=>{
   e.preventDefault();const data=new FormData(form);let lines=['Hello Samzelle African Tours and Safaris, I would like to enquire about a trip.'];
   for(const [k,v] of data.entries()) if(String(v).trim()) lines.push(k+': '+v);
   window.open('https://wa.me/254707411732?text='+encodeURIComponent(lines.join('\\n')),'_blank');
 }));
});
