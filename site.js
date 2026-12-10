(()=>{'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav-links');
if(document.body.classList.contains('subpage')){menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav?.classList.toggle('open',open);});nav?.addEventListener('click',e=>{if(e.target.closest('a')){menu?.setAttribute('aria-expanded','false');nav.classList.remove('open');}});}
document.querySelector('.lang')?.addEventListener('change',e=>{let url=new URL(e.target.value,location.href);if(location.protocol==='file:'&&url.pathname.endsWith('/'))url.pathname+='index.html';location.assign(url.href);});
document.querySelectorAll('[data-legal-link]').forEach(a=>a.addEventListener('click',()=>{const node=document.querySelector(a.getAttribute('href'));if(node)node.open=true;}));
document.querySelectorAll('[data-brochure-form]').forEach(form=>{
 const select=form.querySelector('select'),button=form.querySelector('button[type="submit"]'),section=form.closest('.home-download');
 const sync=()=>{const choice=select.selectedOptions[0];button.disabled=!select.value;if(!select.value)return;section.querySelector('.brochure-book img').src=choice.dataset.cover;section.querySelector('.brochure-code').textContent='PDF / '+choice.dataset.code;};
 select.addEventListener('change',sync);sync();
 form.addEventListener('submit',e=>{e.preventDefault();if(!select.value)return;const option=select.selectedOptions[0],a=document.createElement('a');a.href=new URL(select.value,location.href).href;a.download=option.dataset.filename;a.hidden=true;document.body.append(a);a.click();a.remove();});
});
if(location.protocol==='file:'){document.querySelectorAll('a[href]').forEach(a=>{const raw=a.getAttribute('href');if(raw.startsWith('#')||/^[a-z]+:/i.test(raw))return;const u=new URL(raw,location.href);if(u.pathname.endsWith('/')){u.pathname+='index.html';a.href=u.href;}});}
})();
