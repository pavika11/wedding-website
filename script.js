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
const weddingDate=new Date('2027-02-19T17:00:00+05:30').getTime();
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


/* Scroll-scrubbed miniature-garden reveal */
const gateway=document.querySelector('.forest-gateway');let forestFrame=false;
function updateForest(){if(!gateway)return;const r=gateway.getBoundingClientRect(),travel=Math.max(1,gateway.offsetHeight-innerHeight),p=Math.min(1,Math.max(0,-r.top/travel));gateway.style.setProperty('--forest-open',p.toFixed(3));forestFrame=false}
window.addEventListener('scroll',()=>{if(!forestFrame){requestAnimationFrame(updateForest);forestFrame=true}},{passive:true});window.addEventListener('resize',updateForest);updateForest();

/* Event invitations rise into view as a set, with no awkward accordion controls. */
const eventObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('event-in-view');eventObserver.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.event-card').forEach((el,i)=>{el.style.transitionDelay=(i*120)+'ms';eventObserver.observe(el)});
