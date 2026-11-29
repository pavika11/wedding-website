const $=(s)=>document.querySelector(s);
document.body.classList.add('motion-ready');
const motionSections=document.querySelectorAll('.intro,.events,.family');
const treeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('paint-awake')}
}),{threshold:.16});
motionSections.forEach(section=>treeObserver.observe(section));
const progressBar=document.querySelector('.scroll-progress span');
let scrollTick=false;
function updateScrollMotion(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 const amount=max>0?window.scrollY/max:0;
 if(progressBar)progressBar.style.transform='scaleX('+amount+')';
 scrollTick=false;
}
window.addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(updateScrollMotion);scrollTick=true}},{passive:true});
updateScrollMotion();
const menu=$('.menu-toggle'),nav=$('.nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const weddingDate=new Date('2027-02-20T20:00:00+05:30').getTime();
function tick(){let d=Math.max(0,weddingDate-Date.now());const values={days:Math.floor(d/86400000),hours:Math.floor(d%86400000/3600000),minutes:Math.floor(d%3600000/60000),seconds:Math.floor(d%60000/1000)};Object.entries(values).forEach(([k,v])=>{const el=document.getElementById(k);if(el)el.textContent=k==='days'?String(v).padStart(3,'0'):String(v).padStart(2,'0')})}
tick();setInterval(tick,1000);
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');revealObserver.unobserve(e.target)}}),{threshold:.14});
document.querySelectorAll('.section-heading,.event-card,.family-card,.rsvp-grid,.intro-grid,.venue-note,.storybook-head,.storybook-art,.memory-card,.storybook-end').forEach(el=>revealObserver.observe(el));
const style=document.createElement('style');style.textContent='.seen{opacity:1!important;transform:translateY(0)!important}';document.head.append(style);
/* Scroll-triggered chapters and gentle ambient motion */
const chapterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('chapter-visible');chapterObserver.unobserve(entry.target)}
}),{threshold:.18});
document.querySelectorAll('.event-card,.memory-card,.storybook-art,.family-card,.closing-content').forEach((el,i)=>{
 el.style.transitionDelay=(i%3)*110+'ms';chapterObserver.observe(el);
});




document.querySelectorAll('.photo-page img').forEach(img=>img.addEventListener('error',()=>img.closest('.photo-page')?.classList.add('missing'),{once:true}));
const photoObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('seen');photoObserver.unobserve(entry.target)}}),{threshold:.14});
document.querySelectorAll('.photo-page').forEach((el,i)=>{el.style.transitionDelay=(i%3)*130+'ms';photoObserver.observe(el)});

const scratchCard=document.getElementById('scratchCard');
const scratchCanvas=document.getElementById('scratchLayer');
const revealButton=document.getElementById('scratchReveal');
if(scratchCard&&scratchCanvas){
 const ctx=scratchCanvas.getContext('2d');let drawing=false,erased=0;
 const paintCover=()=>{
  const rect=scratchCard.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  scratchCanvas.width=Math.max(1,Math.round(rect.width*dpr));scratchCanvas.height=Math.max(1,Math.round(rect.height*dpr));
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const g=ctx.createLinearGradient(0,0,rect.width,rect.height);g.addColorStop(0,'#9d7650');g.addColorStop(.5,'#c5a879');g.addColorStop(1,'#806746');
  ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);
  ctx.strokeStyle='rgba(255,246,220,.45)';ctx.lineWidth=1;
  for(let x=-rect.height;x<rect.width;x+=18){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+rect.height,rect.height);ctx.stroke()}
  ctx.fillStyle='#fff1d4';ctx.font='10px DM Sans, sans-serif';ctx.textAlign='center';ctx.letterSpacing='2px';ctx.fillText('A LITTLE SURPRISE',rect.width/2,rect.height/2-10);ctx.font='9px DM Sans, sans-serif';ctx.fillText('SCRATCH TO REVEAL',rect.width/2,rect.height/2+15);
 };
 paintCover();window.addEventListener('resize',paintCover);
 const scratch=(e)=>{if(!drawing)return;const r=scratchCanvas.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(x,y,24,0,Math.PI*2);ctx.fill();erased++;if(erased>35)revealDate()};
 const revealDate=()=>{scratchCard.classList.add('is-revealed');};
 scratchCanvas.addEventListener('pointerdown',e=>{drawing=true;scratchCanvas.setPointerCapture(e.pointerId);scratch(e)});
 scratchCanvas.addEventListener('pointermove',scratch);
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>scratchCanvas.addEventListener(ev,()=>drawing=false));
 if(revealButton)revealButton.addEventListener('click',revealDate);
}
const rsvpForm=document.getElementById('rsvpForm');
if(rsvpForm)rsvpForm.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(rsvpForm);const msg=['Wedding RSVP for Pavika & Sahil','Name: '+f.get('name'),'Phone: '+(f.get('phone')||'Not provided'),'Email: '+(f.get('email')||'Not provided'),'Guests: '+f.get('guests'),'Attendance: '+f.get('attendance'),'Message: '+(f.get('message')||'None')].join(String.fromCharCode(10));window.open('https://wa.me/919118011960?text='+encodeURIComponent(msg),'_blank','noopener');});


// Keep the video visual-only; the wedding song plays separately as background audio.
const music=document.getElementById('musicFrame');
const startWeddingMusic=()=>{
  if(!music||!music.contentWindow)return;
  music.contentWindow.postMessage(JSON.stringify({event:'command',func:'playVideo',args:[]}), '*');
};
if(music){
  music.addEventListener('load',startWeddingMusic);
  startWeddingMusic();
  ['pointerdown','keydown','touchstart'].forEach(eventName=>{
    document.addEventListener(eventName,startWeddingMusic,{once:true,passive:true});
  });
}

// Play the opening video from 00:05 through to the end, with its own audio muted.
const openingVideo=document.querySelector('.opening-film-video');
if(openingVideo){
  openingVideo.muted=true;
  openingVideo.volume=0;
  const playOpeningFilm=()=>{
    openingVideo.muted=true;
    openingVideo.volume=0;
    const result=openingVideo.play();
    if(result&&typeof result.catch==='function')result.catch(()=>{});
  };
  openingVideo.addEventListener('loadedmetadata',()=>{
    openingVideo.currentTime=5;
    playOpeningFilm();
  },{once:true});
  ['pointerdown','keydown','touchstart'].forEach(eventName=>{
    document.addEventListener(eventName,()=>{
      if(openingVideo.paused)playOpeningFilm();
    },{once:true,passive:true});
  });
}


// The two full-width velvet panels meet in the centre, then slide to the edges as the invitation scrolls into view.
const curtainHero=document.querySelector('.hero');
const curtainLeft=document.querySelector('.curtain-left');
const curtainRight=document.querySelector('.curtain-right');
const curtainTies=document.querySelectorAll('.curtain-tie');
function moveWeddingCurtains(){
 if(!curtainHero||!curtainLeft||!curtainRight)return;
 const heroTop=curtainHero.getBoundingClientRect().top+window.scrollY;
 const progress=Math.max(0,Math.min(1,(window.scrollY-heroTop)/(curtainHero.offsetHeight*.68)));
 curtainLeft.style.transform='translateX(-'+(progress*100)+'%)';
 curtainRight.style.transform='translateX('+(progress*100)+'%)';
 curtainTies.forEach(tie=>{tie.style.opacity=String(Math.max(0,1-progress*2))});
}
window.addEventListener('scroll',moveWeddingCurtains,{passive:true});
window.addEventListener('resize',moveWeddingCurtains);
moveWeddingCurtains();
