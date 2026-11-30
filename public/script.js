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
const scratchRevealButton=document.getElementById('scratchReveal');
if(scratchCard&&scratchCanvas){
 const ctx=scratchCanvas.getContext('2d');let drawing=false,erased=0;
 const paintCover=()=>{
  const rect=scratchCard.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  scratchCanvas.width=Math.max(1,Math.round(rect.width*dpr));scratchCanvas.height=Math.max(1,Math.round(rect.height*dpr));
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const g=ctx.createLinearGradient(0,0,rect.width,rect.height);
  g.addColorStop(0,'#8f5b20');g.addColorStop(.18,'#d8ad55');g.addColorStop(.42,'#f4d98c');g.addColorStop(.68,'#bd8736');g.addColorStop(1,'#754719');
  ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);
  ctx.fillStyle='rgba(255,241,194,.12)';
  for(let y=0;y<rect.height;y+=4)ctx.fillRect(0,y,rect.width,1);
  ctx.strokeStyle='rgba(255,238,185,.9)';ctx.lineWidth=1.2;ctx.strokeRect(12,12,rect.width-24,rect.height-24);
  ctx.strokeStyle='rgba(83,48,15,.55)';ctx.lineWidth=1;ctx.strokeRect(17,17,rect.width-34,rect.height-34);
  ctx.fillStyle='rgba(255,242,197,.9)';ctx.font='16px Georgia,serif';ctx.textAlign='center';
  ctx.fillText('✦',30,38);ctx.fillText('✦',rect.width-30,38);ctx.fillText('✦',30,rect.height-24);ctx.fillText('✦',rect.width-30,rect.height-24);
  ctx.fillStyle='#fff4d5';ctx.font='600 12px DM Sans, sans-serif';ctx.letterSpacing='4px';ctx.shadowColor='rgba(54,29,8,.55)';ctx.shadowBlur=5;ctx.fillText('SCRATCH',rect.width/2,rect.height/2+5);ctx.shadowBlur=0;
 };
 paintCover();window.addEventListener('resize',paintCover);
 const scratch=(e)=>{if(!drawing)return;const r=scratchCanvas.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(x,y,24,0,Math.PI*2);ctx.fill();erased++;if(erased>35)revealDate()};
 const revealDate=()=>{scratchCard.classList.add('is-revealed');};
 scratchCanvas.addEventListener('pointerdown',e=>{drawing=true;scratchCanvas.setPointerCapture(e.pointerId);scratch(e)});
 scratchCanvas.addEventListener('pointermove',scratch);
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>scratchCanvas.addEventListener(ev,()=>drawing=false));
 if(scratchRevealButton)scratchRevealButton.addEventListener('click',revealDate);
}
// Load family names and RSVP contact details from Cloudflare Pages runtime config.
let invitationConfig = null;
const invitationConfigReady = fetch('/api/config', { headers: { Accept: 'application/json' } })
  .then(response => {
    if (!response.ok) throw new Error('Invitation config unavailable');
    return response.json();
  })
  .then(config => {
    invitationConfig = config;
    document.querySelectorAll('[data-family]').forEach(el => {
      const key = el.dataset.family.replace('-parents', '');
      el.textContent = config.parents?.[key] || '';
    });
    document.querySelectorAll('[data-contact]').forEach(el => {
      const number = String(config.contacts?.[el.dataset.contact] || '').replace(/\D/g, '');
      if (!number) { el.hidden = true; return; }
      const local = number.startsWith('91') ? number.slice(2) : number;
      el.textContent = local;
      el.href = 'tel:+' + number;
    });
    return config;
  })
  .catch(error => {
    console.error(error);
    document.querySelectorAll('[data-family], [data-contact]').forEach(el => { el.hidden = true; });
    return null;
  });

const rsvpForm=document.getElementById('rsvpForm');
if(rsvpForm)rsvpForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const config = await invitationConfigReady;
  const number = String(config?.contacts?.pavika || '').replace(/\D/g, '');
  if (!number) { alert('RSVP contact details are temporarily unavailable. Please try again later.'); return; }
  const f=new FormData(rsvpForm);
  const msg=['Wedding RSVP for Pavika & Sahil','Name: '+f.get('name'),'Phone: '+(f.get('phone')||'Not provided'),'Email: '+(f.get('email')||'Not provided'),'Guests: '+f.get('guests'),'Attendance: '+f.get('attendance'),'Message: '+(f.get('message')||'None')].join(String.fromCharCode(10));
  window.open('https://wa.me/'+number+'?text='+encodeURIComponent(msg),'_blank','noopener');
});


// Opening reveal: click the invitation label to open the curtains and start the film.
(() => {
  const section = document.getElementById('opening');
  const curtains = section?.querySelector('.wedding-curtains');
  const button = section?.querySelector('.curtain-reveal-button');
  const video = section?.querySelector('.opening-film-video');
  const musicFrame = document.getElementById('musicFrame');
  let opened = false;
  let player = null;

  const startMusic = () => {
    if (player && typeof player.playVideo === 'function') {
      player.seekTo(5, true);
      player.playVideo();
    } else if (musicFrame?.contentWindow) {
      musicFrame.contentWindow.postMessage(JSON.stringify({
        event: 'command', func: 'seekTo', args: [5, true]
      }), '*');
      musicFrame.contentWindow.postMessage(JSON.stringify({
        event: 'command', func: 'playVideo', args: []
      }), '*');
    }
  };

  if (musicFrame && window.YT?.Player) {
    player = new YT.Player('musicFrame');
  } else if (musicFrame) {
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('musicFrame');
      if (opened) startMusic();
    };
    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    api.async = true;
    document.head.appendChild(api);
  }

  const openInvitation = () => {
    if (opened) return;
    opened = true;
    curtains?.classList.add('curtains-open');
    section?.classList.add('invitation-opened');
    document.body.classList.add('invitation-unlocked');
    button?.setAttribute('aria-label', 'Invitation opened');
    button?.classList.add('is-hidden');
    if (video) {
      video.muted = true;
      video.volume = 0;
      const play = () => {
        try { video.currentTime = 5; } catch (e) {}
        const result = video.play();
        if (result?.catch) result.catch(() => {});
      };
      // Keep the opening film playing: restart from the existing 5-second in-point
      // whenever it reaches the end, rather than stopping after one pass.
      video.addEventListener('ended', () => {
        try { video.currentTime = 5; } catch (e) {}
        const replay = video.play();
        if (replay?.catch) replay.catch(() => {});
      });
      if (video.readyState >= 1) play();
      else video.addEventListener('loadedmetadata', play, { once: true });
    }
    startMusic();
  };

  if (button) {
    button.addEventListener('click', openInvitation);
    button.addEventListener('pointerup', (event) => {
      if (event.pointerType === 'touch') openInvitation();
    });
  }
})();


// Reveal section titles gently as each page enters the viewport.
(() => {
  const titles = document.querySelectorAll(
    'main > section:not(#opening) h2, main > section:not(#opening) h3'
  );
  titles.forEach((title, index) => {
    title.classList.add('scroll-title');
    title.style.setProperty('--title-delay', (index % 3) * 90 + 'ms');
  });
  const titleObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('title-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -35px 0px' });
  titles.forEach(title => titleObserver.observe(title));
})();
