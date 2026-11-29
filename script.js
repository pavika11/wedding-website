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

/* The two painted tree walls slide apart with scroll progress */
const gateway=document.querySelector('.forest-gateway');let forestFrame=false;
function updateForest(){if(!gateway)return;const r=gateway.getBoundingClientRect(),travel=Math.max(1,gateway.offsetHeight-innerHeight),p=Math.min(1,Math.max(0,-r.top/travel));gateway.style.setProperty('--forest-open',p.toFixed(3));forestFrame=false}
window.addEventListener('scroll',()=>{if(!forestFrame){requestAnimationFrame(updateForest);forestFrame=true}},{passive:true});window.addEventListener('resize',updateForest);updateForest();

/* Celebration cards open like little story chapters */
document.querySelectorAll('.event-open').forEach(button=>button.addEventListener('click',()=>{const panel=button.nextElementSibling,open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));panel.hidden=!open;button.firstChild.textContent=open?'CLOSE THIS CHAPTER ':'OPEN THIS CHAPTER '}));

/* Interactive scratch-off date reveal */
(()=>{const canvas=document.getElementById('scratchLayer'),card=document.getElementById('scratchCard');if(!canvas||!card)return;const ctx=canvas.getContext('2d');let drawing=false,last=null,revealed=false;
function paint(){const r=card.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const g=ctx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#9c7547');g.addColorStop(.48,'#c5a16a');g.addColorStop(1,'#8c6844');ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);ctx.fillStyle='rgba(255,242,211,.28)';for(let i=0;i<90;i++){ctx.beginPath();ctx.arc((i*73)%r.width,(i*47)%r.height,1.1,0,Math.PI*2);ctx.fill()}ctx.strokeStyle='rgba(255,238,199,.75)';ctx.lineWidth=1;ctx.strokeRect(12,12,r.width-24,r.height-24)}
function pos(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function scratch(e){if(!drawing)return;const p=pos(e);ctx.globalCompositeOperation='destination-out';ctx.lineWidth=38;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();if(last){ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y)}else{ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+1,p.y+1)}ctx.stroke();last=p}
function finish(){drawing=false;last=null;try{const d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let clear=0;for(let i=3;i<d.length;i+=32)if(d[i]<40)clear++;if(clear/(d.length/32)>.38&&!revealed){revealed=true;canvas.style.transition='opacity .7s';canvas.style.opacity='0';document.getElementById('scratchInstruction').textContent='THE DATE IS REVEALED ♡';setTimeout(()=>canvas.remove(),750)}}catch(e){}}
canvas.addEventListener('pointerdown',e=>{drawing=true;last=pos(e);canvas.setPointerCapture(e.pointerId);scratch(e)});canvas.addEventListener('pointermove',scratch);canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);paint();window.addEventListener('resize',()=>{if(canvas.isConnected&&!revealed)paint()})})();
