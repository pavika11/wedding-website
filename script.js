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
const music=$('#musicFrame'),sound=$('#soundToggle');let playing=false;
sound.addEventListener('click',()=>{playing=!playing;music.contentWindow.postMessage(JSON.stringify({event:'command',func:playing?'playVideo':'pauseVideo',args:[]}), '*');sound.querySelector('.sound-label').textContent=playing?'Pause our song':'Play our song';sound.setAttribute('aria-label',playing?'Pause wedding song':'Play wedding song')});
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

const revealButton=document.getElementById('scratchReveal');
if(revealButton)revealButton.addEventListener('click',()=>{const layer=document.getElementById('scratchLayer');if(layer){layer.style.transition='opacity .65s';layer.style.opacity='0';setTimeout(()=>layer.remove(),700)}revealButton.textContent='♡  20TH FEBRUARY 2027  ♡';});
const rsvpForm=document.getElementById('rsvpForm');
if(rsvpForm)rsvpForm.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(rsvpForm);const msg=['Wedding RSVP for Pavika & Sahil','Name: '+f.get('name'),'Phone: '+(f.get('phone')||'Not provided'),'Email: '+(f.get('email')||'Not provided'),'Guests: '+f.get('guests'),'Attendance: '+f.get('attendance'),'Message: '+(f.get('message')||'None')].join(String.fromCharCode(10));window.open('https://wa.me/919118011960?text='+encodeURIComponent(msg),'_blank','noopener');});
