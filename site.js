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

// Social profiles are connected here once their public URLs are supplied.
(()=>{const footer=document.querySelector('footer');if(!footer||footer.querySelector('.footer-social'))return;
const profiles=[
 ['LinkedIn','<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4"/>','https://www.linkedin.com/company/ems-switchboards/'],
 ['X','<path d="M4 3h4l12 18h-4L4 3Zm16 0L4 21"/>'],
 ['Facebook','<path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v8"/>'],
 ['Instagram','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'],
 ['YouTube','<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>'],
 ['TikTok','<path d="M14 3v12a4 4 0 1 1-4-4m4-8c1 4 3 5 6 5"/>'],
 ['Threads','<path d="M19 6c-2-4-10-5-14 0-3 5-1 14 6 15 6 1 10-4 8-8-2-4-10-4-10 0 0 3 7 3 7-3 0-4-5-5-8-2"/>'],
 ['WhatsApp','<path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z"/><path d="m8 7-1 2c1 4 4 7 8 7l2-2-3-2-1 1c-2-1-3-2-3-3l1-1-2-2Z"/>'],
 ['Telegram','<path d="m3 10 18-7-4 18-6-6-4 3 1-6 9-6-6 9m-8-5 5 2"/>'],
 ['Discord','<path d="M8 5 5 6C3 9 2 13 2 17l5 2 2-3m7-11 3 1c2 3 3 7 3 11l-5 2-2-3M7 8c3-1 7-1 10 0M7 16c3 2 7 2 10 0"/><circle cx="8.5" cy="12" r="1"/><circle cx="15.5" cy="12" r="1"/>'],
 ['Pinterest','<circle cx="12" cy="12" r="9"/><path d="m9 21 3-13m-4 6c-4-6 5-12 9-6 3 5-3 10-5 6"/>'],
 ['Reddit','<path d="m12 8 2-5 5 1M6 10C1 6 0 14 5 14m13-4c5-4 6 4 1 4"/><ellipse cx="12" cy="14" rx="8" ry="6"/><circle cx="8" cy="13" r=".7"/><circle cx="16" cy="13" r=".7"/><path d="M9 16c2 1 4 1 6 0"/><circle cx="20" cy="4" r="1.5"/>']
];
const row=document.createElement('div');row.className='wrap footer-social';const list=document.createElement('ul');list.className='social-icons';
for(const [name,shape,url]of profiles){const item=document.createElement('li'),icon=document.createElement(url?'a':'span');icon.className='social-icon';icon.title=name;icon.setAttribute('aria-label',name);if(url){icon.href=url;icon.target='_blank';icon.rel='noopener noreferrer';}else icon.setAttribute('role','img');icon.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg>';item.append(icon);list.append(item);}
row.append(list);footer.querySelector('.footer-main')?.after(row);
})();
