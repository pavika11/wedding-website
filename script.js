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


// Keep the opening video muted and synchronize it with the separate wedding song.
const music=document.getElementById('musicFrame');
const openingVideo=document.querySelector('.opening-film-video');
let weddingMusicPlayer=null;
let firstGestureHandled=false;

const playOpeningVideo=()=>{
  if(!openingVideo)return;
  openingVideo.muted=true;
  openingVideo.volume=0;
  const result=openingVideo.play();
  if(result&&typeof result.catch==='function')result.catch(()=>{});
};

const startWeddingMusic=()=>{
  if(weddingMusicPlayer&&typeof weddingMusicPlayer.playVideo==='function'){
    weddingMusicPlayer.seekTo(5,true);
    weddingMusicPlayer.playVideo();
  }else if(music&&music.contentWindow){
    music.contentWindow.postMessage(JSON.stringify({event:'command',func:'seekTo',args:[5,true]}), '*');
    music.contentWindow.postMessage(JSON.stringify({event:'command',func:'playVideo',args:[]}), '*');
  }
};

// Try audible autoplay immediately when the YouTube player is ready.
if(music){
  window.onYouTubeIframeAPIReady=()=>{
    weddingMusicPlayer=new YT.Player('musicFrame',{
      events:{
        onReady:()=>{
          if(openingVideo&&openingVideo.readyState>=1){
            openingVideo.currentTime=5;
            playOpeningVideo();
          }
          startWeddingMusic();
        }
      }
    });
  };
  const youtubeApi=document.createElement('script');
  youtubeApi.src='https://www.youtube.com/iframe_api';
  youtubeApi.async=true;
  document.head.appendChild(youtubeApi);
}

// If the browser blocks sound autoplay, use the visitor's first interaction
// to restart both from the same five-second point together.
const syncWeddingPlayback=()=>{
  if(firstGestureHandled)return;
  firstGestureHandled=true;
  if(openingVideo){
    try{openingVideo.currentTime=5;}catch(error){}
    playOpeningVideo();
  }
  startWeddingMusic();
};
['pointerdown','keydown','touchstart'].forEach(eventName=>{
  document.addEventListener(eventName,syncWeddingPlayback,{once:true,passive:true});
});

// The opening film is always silent; the separate wedding song supplies the audio.
if(openingVideo){
  openingVideo.muted=true;
  openingVideo.volume=0;
  openingVideo.addEventListener('loadedmetadata',()=>{
    openingVideo.currentTime=5;
    playOpeningVideo();
  },{once:true});
}


// Open the full-width curtains immediately when the invitation (page two) enters the viewport.
const invitationPage=document.querySelector('#home');
const weddingCurtains=document.querySelector('.wedding-curtains');
if(invitationPage&&weddingCurtains){
 const openCurtains=()=>weddingCurtains.classList.add('curtains-open');
 if('IntersectionObserver' in window){
  const curtainObserver=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    openCurtains();
    curtainObserver.disconnect();
   }
  },{threshold:0.12});
  curtainObserver.observe(invitationPage);
 }else{
  openCurtains();
 }
}
