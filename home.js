const emsRuntime=JSON.parse(document.querySelector("#runtime-data").textContent);
(()=>{'use strict';
const steps=JSON.parse(document.querySelector('#step-data').textContent),section=document.querySelector('.process-scroll'),pin=document.querySelector('.process-pin'),rows=[...document.querySelectorAll('.station')],cable=document.querySelector('.cable'),energy=document.querySelector('.cable-energy'),signal=document.querySelector('.signal'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),dialog=document.querySelector('.step-dialog');
let length=1,raf=false,active=0,manual=false,opener=null,points=[];
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
function geometry(){const box=cable.getBoundingClientRect();points=rows.map(row=>{const t=row.querySelector('.terminal').getBoundingClientRect();return {x:t.left+t.width/2-box.left,y:t.top+t.height/2-box.top};});if(!points.length)return;const x=points[0].x,last=points.at(-1);const d=`M${x} 0 L${x} ${last.y} Q${x} ${last.y+28} ${x+28} ${last.y+28} L${last.x+56} ${last.y+28}`;cable.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);cable.querySelectorAll('path').forEach(p=>p.setAttribute('d',d));length=energy.getTotalLength();energy.style.strokeDasharray=length;const bridge=document.querySelector('.handoff-cable'),host=document.querySelector('.features'),hb=host.getBoundingClientRect(),w=host.clientWidth||hb.width,h=host.offsetHeight||hb.height,end=box.left+x-hb.left;bridge.setAttribute('viewBox',`0 0 ${w} ${h}`);bridge.querySelectorAll('path').forEach(p=>p.setAttribute('d',`M${w*.26} -2 C${w*.26} ${h*.45} ${end} ${h*.4} ${end} ${h+2}`));update();}
function highlight(i){active=i;rows.forEach((row,n)=>{row.classList.toggle('active',n===i);row.classList.toggle('passed',n<i);if(n===i)row.setAttribute('aria-current','step');else row.removeAttribute('aria-current');});}
function update(){raf=false;const rect=section.getBoundingClientRect(),travel=Math.max(1,section.offsetHeight-pin.offsetHeight),p=clamp(-rect.top/travel),entered=rect.top<=1&&rect.bottom>=pin.offsetHeight-1;
 if(!manual&&!reduced.matches){if(rect.top>1)highlight(0);else highlight(Math.min(7,Math.floor(p*8)));}
 const q=points[active]||{y:0};let progress;
 if(entered&&!manual&&!reduced.matches){const from=points[0].y,to=length;progress=(from+(to-from)*p)/length;}else progress=q.y/length;
 progress=clamp(progress);energy.style.strokeDashoffset=length*(1-progress);const pt=energy.getPointAtLength(length*progress);signal.setAttribute('cx',pt.x);signal.setAttribute('cy',pt.y);
}
function schedule(){if(!raf){raf=true;requestAnimationFrame(update);}}
window.addEventListener('scroll',()=>{if(!dialog.open)manual=false;schedule();},{passive:true});new ResizeObserver(geometry).observe(document.querySelector('.station-rows'));document.fonts.ready.then(geometry);window.addEventListener('resize',geometry,{passive:true});
rows.forEach((row,i)=>row.addEventListener('click',()=>{manual=true;highlight(i);update();const s=steps[i];opener=row;dialog.querySelector('.dialog-number').textContent=(i===7?emsRuntime.ui.nonstop_label:s.number+' / '+emsRuntime.ui.process_label);dialog.querySelector('h2').textContent=s.title;dialog.querySelector('.dialog-detail').textContent=s.detail;dialog.querySelector('.dialog-output strong').textContent=s.output;dialog.querySelector('.btn').href=i===7?'mailto:support@ems.limited':'mailto:obchod@ems.limited?subject='+encodeURIComponent(emsRuntime.ui.project_subject+': '+s.title);dialog.querySelector(".dialog-service-link").href=emsRuntime.step_urls[i]+(location.protocol==="file:"?"index.html":"");dialog.showModal();}));
dialog.querySelector('.dialog-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav-links');menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open);};nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded',false);}});
const video=document.querySelector('.film video'),heroScroll=document.querySelector('.hero-scroll'),hero=document.querySelector('.hero'),finish=document.querySelector('.hero-finish'),film=document.querySelector('.film');
const caption=document.querySelector('.film-caption-stage'),heroCopy=document.querySelector('.hero-copy');
const chapters=emsRuntime.chapters;
let loaded=false,ready=false,target=0,seekPending=false,videoRAF=false,heroProgress=0,handoffMix=0;
function renderCaption(){const time=Number(video.currentTime)||0;const chapter=chapters.find(c=>time>=c.start&&time<=c.end);let alpha=0;if(chapter&&!reduced.matches){alpha=Math.min(clamp((time-chapter.start)/.4),clamp((chapter.end-time)/.45))*(1-handoffMix);caption.querySelector('.caption-number').textContent=chapter.n;caption.querySelector('h2').textContent=chapter.title;caption.querySelector('p').textContent=chapter.text;caption.setAttribute('data-side',chapter.side);}caption.style.opacity=alpha;caption.style.transform=`translate3d(${(1-alpha)*(chapter?.side==='right'?18:-18)}px,0,0)`;const copyOpacity=reduced.matches||!ready?1:heroProgress<.012?1:handoffMix;heroCopy.style.opacity=copyOpacity;heroCopy.inert=copyOpacity<.1;caption.setAttribute("aria-hidden",String(alpha<.1));}
document.querySelectorAll('[data-legal-link]').forEach(a=>a.addEventListener('click',()=>{const panel=document.querySelector(a.getAttribute('href'));if(panel)panel.open=true;}));
function loadVideo(){
 if(loaded)return;
 loaded=true;
 const mediaBase=new URL('.',new URL(document.querySelector('script[src*="home.js"]').getAttribute('src'),location.href));
 const source=new URL(innerWidth<=600?'assets/hero-ems-4k-mobile.mp4?v=portrait1':'assets/hero-ems-4k.mp4',mediaBase).href;
 video.preload='auto';video.muted=true;
 // Let the browser request byte ranges instead of buffering the complete 4K file.
 let retried=false;
 video.addEventListener('error',()=>{
  if(retried||video.error?.code!==2)return;
  retried=true;
  const retry=new URL(source);retry.searchParams.set('retry','1');
  video.src=retry.href;video.load();
 });
 video.src=source;video.load();
}

function seekVideo(){if(!ready||video.seeking||seekPending||!Number.isFinite(video.duration))return;const t=clamp(target)*(video.duration-.045);if(Math.abs(video.currentTime-t)>.025){seekPending=true;video.currentTime=t;}}
function syncVideo(){videoRAF=false;const rect=heroScroll.getBoundingClientRect(),travel=Math.max(1,heroScroll.offsetHeight-hero.offsetHeight);const p=clamp(-rect.top/travel);heroProgress=p;hero.classList.toggle('film-active',p>.012&&p<.95&&ready&&!reduced.matches);target=clamp(p/.85);const fade=clamp((p-.85)/.1),mix=fade*fade*(3-2*fade);handoffMix=mix;finish.style.opacity=reduced.matches?1:mix;film.style.opacity=reduced.matches?0:1-mix;if(!reduced.matches)seekVideo();renderCaption();}
function queueVideo(){if(!videoRAF){videoRAF=true;requestAnimationFrame(syncVideo);}}
video.addEventListener('loadedmetadata',()=>{ready=true;seekPending=false;video.pause();syncVideo();});
video.addEventListener('loadeddata',()=>{seekPending=false;queueVideo();});
video.addEventListener('seeked',()=>{seekPending=false;renderCaption();seekVideo();});video.addEventListener('timeupdate',renderCaption);
video.addEventListener('error',()=>{ready=false;});
window.addEventListener('scroll',queueVideo,{passive:true});window.addEventListener('resize',queueVideo,{passive:true});
new IntersectionObserver(entries=>{if(entries[0].isIntersecting)loadVideo();},{rootMargin:'400px'}).observe(heroScroll);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)queueVideo();});
reduced.addEventListener('change',()=>{video.pause();geometry();queueVideo();});loadVideo();geometry();
})();

(()=>{const v=document.querySelector('.workshop-video'),button=document.querySelector('.workshop-motion'),mq=matchMedia('(prefers-reduced-motion: reduce)');if(!v)return;let visible=false,userPaused=false,loaded=false;
function pause(){v.pause();button.textContent='▷';button.setAttribute('aria-label',emsRuntime.ui.play_bg);button.setAttribute('aria-pressed','true');}
async function play(){if(!loaded){v.src=v.dataset.src;v.load();loaded=true;}try{await v.play();button.textContent='Ⅱ';button.setAttribute('aria-label',emsRuntime.ui.pause_bg);button.setAttribute('aria-pressed','false');}catch{pause();}}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!userPaused&&!mq.matches&&!navigator.connection?.saveData&&!document.hidden)play();else pause();},{threshold:.15}).observe(v);
button.addEventListener('click',()=>{if(v.paused){userPaused=false;play();}else{userPaused=true;pause();}});document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else if(visible&&!userPaused&&!mq.matches&&!navigator.connection?.saveData)play();});mq.addEventListener('change',()=>{if(mq.matches)pause();else if(visible&&!userPaused)play();});})();

(()=>{const chart=document.querySelector('.status-spark svg');if(!chart)return;const mq=matchMedia('(prefers-reduced-motion: reduce)');function sync(){if(mq.matches)chart.pauseAnimations();else chart.unpauseAnimations();}mq.addEventListener('change',sync);sync();})();

(()=>{const host=document.querySelector('.hero-finish'),frame=document.querySelector('.finish-frame'),v=document.querySelector('.finish-loop'),button=document.querySelector('.finish-motion'),hero=document.querySelector('.hero'),mq=matchMedia('(prefers-reduced-motion: reduce)');if(!v)return;let loaded=false,manualPause=false,playing=false,busy=false;
const portrait=innerWidth<=600;
if(portrait){
const base=new URL('.',new URL(document.querySelector('script[src*="home.js"]').getAttribute('src'),location.href));
v.dataset.src=new URL('assets/robot-loop-portrait-720p.mp4',base).href;
const poster=new URL('assets/robot-loop-portrait-poster.webp',base).href;
v.poster=poster;frame.querySelector('.finish-poster').src=poster;
const effects=frame.querySelector('.finish-effects');
effects.setAttribute('viewBox','0 0 720 1280');
effects.querySelectorAll('path').forEach(p=>p.setAttribute('d','M211 697 C180 740 15 700 34 776 C-30 835 290 850 301 916 C330 1030 120 1180 45 1280'));
effects.querySelector('.finish-blue-pulse').setAttribute('stroke-width','3');
effects.querySelectorAll('.finish-led').forEach((led,i)=>{led.setAttribute('x',String(150+i*20));led.setAttribute('y','510');});
}
if(!portrait){
const base=new URL('.',new URL(document.querySelector('script[src*="home.js"]').getAttribute('src'),location.href));
v.dataset.src=new URL('assets/robot-loop-4k.mp4',base).href;
const poster=new URL('assets/robot-loop-4k-poster.webp',base).href;
v.poster=poster;frame.querySelector('.finish-poster').src=poster;
const effects=frame.querySelector('.finish-effects');
effects.querySelectorAll('path').forEach(p=>p.setAttribute('d','M634 705 C600 755 400 750 310 815 C190 870 230 900 254 941'));
effects.querySelectorAll('.finish-led').forEach((led,i)=>{led.setAttribute('x',String(480+i*18));led.setAttribute('y','587');});
}
function fit(){const w=host.clientWidth,h=host.clientHeight,bw=portrait?720:1672,bh=portrait?1280:941,scale=Math.max(w/bw,h/bh),left=(w-bw*scale)*.5;frame.style.width=(bw*scale)+'px';frame.style.height=(bh*scale)+'px';frame.style.left=left+'px';frame.style.top=((h-bh*scale)*.5)+'px';}
async function sync(){busy=false;fit();const b=hero.getBoundingClientRect(),visible=Number(host.style.opacity)>.12&&b.bottom>0&&b.top<innerHeight&&!document.hidden;const enabled=visible&&!mq.matches&&!navigator.connection?.saveData&&!manualPause;button.hidden=!visible||mq.matches;host.classList.toggle('finish-running',enabled);if(enabled){if(!loaded){v.src=v.dataset.src;v.load();loaded=true;}if(!playing){playing=true;try{await v.play();}catch{playing=false;}}}else{v.pause();playing=false;}}
function queue(){if(!busy){busy=true;requestAnimationFrame(sync);}}
button.addEventListener('click',()=>{manualPause=!manualPause;button.textContent=manualPause?'▷':'Ⅱ';button.setAttribute('aria-label',manualPause?emsRuntime.ui.play_robot:emsRuntime.ui.pause_robot);button.setAttribute('aria-pressed',String(manualPause));queue();});window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue,{passive:true});document.addEventListener('visibilitychange',queue);mq.addEventListener('change',queue);new ResizeObserver(queue).observe(host);queue();})();
