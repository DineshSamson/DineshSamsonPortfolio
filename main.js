var audio=document.getElementById("audioPlayer"),loader=document.getElementById("preloader");function settingtoggle(){document.getElementById("setting-container").classList.toggle("settingactivate"),document.getElementById("visualmodetogglebuttoncontainer").classList.toggle("visualmodeshow"),document.getElementById("soundtogglebuttoncontainer").classList.toggle("soundmodeshow")}function playpause(){!1==document.getElementById("switchforsound").checked?audio.pause():audio.play()}function visualmode(){document.body.classList.toggle("light-mode"),document.querySelectorAll(".needtobeinvert").forEach(function(e){e.classList.toggle("invertapplied")})}window.addEventListener("load",function(){loader.style.display="none",document.querySelector(".hey").classList.add("popup")});let emptyArea=document.getElementById("emptyarea"),mobileTogglemenu=document.getElementById("mobiletogglemenu");function hamburgerMenu(){document.body.classList.toggle("stopscrolling"),document.getElementById("mobiletogglemenu").classList.toggle("show-toggle-menu"),document.getElementById("burger-bar1").classList.toggle("hamburger-animation1"),document.getElementById("burger-bar2").classList.toggle("hamburger-animation2"),document.getElementById("burger-bar3").classList.toggle("hamburger-animation3")}function hidemenubyli(){document.body.classList.toggle("stopscrolling"),document.getElementById("mobiletogglemenu").classList.remove("show-toggle-menu"),document.getElementById("burger-bar1").classList.remove("hamburger-animation1"),document.getElementById("burger-bar2").classList.remove("hamburger-animation2"),document.getElementById("burger-bar3").classList.remove("hamburger-animation3")}const sections=document.querySelectorAll("section"),navLi=document.querySelectorAll(".navbar .navbar-tabs .navbar-tabs-ul li"),mobilenavLi=document.querySelectorAll(".mobiletogglemenu .mobile-navbar-tabs-ul li");window.addEventListener("scroll",()=>{let e="";sections.forEach(t=>{let o=t.offsetTop;t.clientHeight,pageYOffset>=o-200&&(e=t.getAttribute("id"))}),mobilenavLi.forEach(t=>{t.classList.remove("activeThismobiletab"),t.classList.contains(e)&&t.classList.add("activeThismobiletab")}),navLi.forEach(t=>{t.classList.remove("activeThistab"),t.classList.contains(e)&&t.classList.add("activeThistab")})}),console.log("%c Designed and Developed by Vinod Jangid ","background-image: linear-gradient(90deg,#8000ff,#6bc5f8); color: white;font-weight:900;font-size:1rem; padding:20px;");let mybutton=document.getElementById("backtotopbutton");function scrollFunction(){document.body.scrollTop>400||document.documentElement.scrollTop>400?mybutton.style.display="block":mybutton.style.display="none"}function scrolltoTopfunction(){document.body.scrollTop=0,document.documentElement.scrollTop=0}window.onscroll=function(){scrollFunction()},document.addEventListener("contextmenu",function(e){"IMG"===e.target.nodeName&&e.preventDefault()},!1);let Pupils=document.getElementsByClassName("footer-pupil"),pupilsArr=Array.from(Pupils),pupilStartPoint=-10,pupilRangeX=20,pupilRangeY=15,mouseXStartPoint=0,mouseXEndPoint=window.innerWidth,currentXPosition=0,fracXValue=0,mouseYEndPoint=window.innerHeight,currentYPosition=0,fracYValue=0,mouseXRange=mouseXEndPoint-mouseXStartPoint;const mouseMove=e=>{fracXValue=(currentXPosition=e.clientX-mouseXStartPoint)/mouseXRange,fracYValue=(currentYPosition=e.clientY)/mouseYEndPoint;let t=pupilStartPoint+fracXValue*pupilRangeX,o=pupilStartPoint+fracYValue*pupilRangeY;pupilsArr.forEach(e=>{e.style.transform=`translate(${t}px, ${o}px)`})},windowResize=e=>{mouseXEndPoint=window.innerWidth,mouseYEndPoint=window.innerHeight,mouseXRange=mouseXEndPoint-mouseXStartPoint};window.addEventListener("mousemove",mouseMove),window.addEventListener("resize",windowResize);
// Project category filters
const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('.work-item').forEach(item => { item.hidden = button.dataset.filter !== 'all' && !item.dataset.category.split(' ').includes(button.dataset.filter); });
  if (window.AOS) AOS.refresh();
}));

// Touch and keyboard interaction for the original jello heading effect.
document.querySelectorAll('.unified-heading .heading-letter').forEach(letter => {
  letter.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    letter.classList.remove('is-tapped');
    void letter.offsetWidth;
    letter.classList.add('is-tapped');
    setTimeout(() => letter.classList.remove('is-tapped'), 900);
  });
});
document.querySelectorAll('.unified-heading h2').forEach(heading => {
  heading.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    heading.querySelectorAll('.heading-letter').forEach((letter, i) => {
      setTimeout(() => { letter.classList.add('is-tapped'); setTimeout(() => letter.classList.remove('is-tapped'), 900); }, i * 35);
    });
  });
});
// Lightweight procedural 3D wireframe, projected onto a responsive 2D canvas.
(() => {
 const canvas=document.getElementById('hero-wireframe'); if(!canvas)return;
 const ctx=canvas.getContext('2d'); if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,px=0,py=0,visible=true,frame=0,last=0,angle=0;
 const points=[],edges=[],N=32,M=16;
 for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
  const a=i*2*Math.PI/N,b=j*Math.PI/M;
  const r=1+.12*Math.sin(a*5)*Math.sin(b*4);
  points.push([r*Math.sin(b)*Math.cos(a),r*Math.cos(b),r*Math.sin(b)*Math.sin(a)]);
  const k=j*N+i;edges.push([k,j*N+(i+1)%N]);if(j<M)edges.push([k,k+N]);
 }
 function draw(){if(!w||!h)return;ctx.clearRect(0,0,w,h);const scale=Math.min(w,h)*.29;
  const a=angle+px*.65,b=.35+py*.55;
  const projected=points.map(([x,y,z])=>{const X=x*Math.cos(a)-z*Math.sin(a),Z=x*Math.sin(a)+z*Math.cos(a);const Y=y*Math.cos(b)-Z*Math.sin(b),D=y*Math.sin(b)+Z*Math.cos(b);const p=3.5/(3.5-D);return [w/2+X*scale*p,h/2+Y*scale*p,D];});
  for(const [i,j] of edges){const u=projected[i],v=projected[j];ctx.strokeStyle=`rgba(${u[2]>0?'182,139,244':'111,169,245'},${u[2]>0?.75:.24})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(u[0],u[1]);ctx.lineTo(v[0],v[1]);ctx.stroke();}
  for(let i=0;i<45;i++){const t=i*2.39996+angle*.2,r=scale*(1.35+(i%7)*.12);ctx.fillStyle=i%2?'#b78be9':'#80c9ff';ctx.globalAlpha=.25+(i%5)*.12;ctx.beginPath();ctx.arc(w/2+Math.cos(t)*r,h/2+Math.sin(t)*r*.8,1+(i%3)*.4,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
 }
 function tick(t){frame=0;if(!visible||document.hidden||reduced.matches)return;angle+=Math.min((t-(last||t))/1000,.05)*.35;last=t;draw();frame=requestAnimationFrame(tick);}
 function start(){if(!frame&&visible&&!document.hidden&&!reduced.matches){last=0;frame=requestAnimationFrame(tick);}}
 function stop(){cancelAnimationFrame(frame);frame=0;}
 function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw();}
 new ResizeObserver(resize).observe(canvas);new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else stop();}).observe(canvas);
 canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;if(!reduced.matches)draw();});
 canvas.addEventListener('pointerleave',()=>{px=py=0;draw();});document.addEventListener('visibilitychange',()=>document.hidden?stop():start());reduced.addEventListener('change',()=>{stop();draw();start();});resize();start();
})();

// V2.3 navigation and email contact
(() => {
 const links=[...document.querySelectorAll('.navbar-tabs-ul a,.mobile-navbar-tabs-ul a')];
 function updateNav(){let id='home';for(const link of links){const target=document.getElementById(link.hash.slice(1));if(target&&target.getBoundingClientRect().top<=200)id=target.id;}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-8)id='footer';for(const link of links){const active=link.hash==='#'+id;const li=link.parentElement;li.classList.toggle(li.classList.contains('mobile-navbar-tabs-li')?'activeThismobiletab':'activeThistab',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
 window.addEventListener('scroll',updateNav,{passive:true});window.addEventListener('load',updateNav);updateNav();
 const dialog=document.getElementById('email-dialog');document.querySelector('.email-trigger').addEventListener('click',()=>dialog.showModal());document.getElementById('close-email').addEventListener('click',()=>dialog.close());document.getElementById('copy-email').addEventListener('click',async()=>{const status=document.getElementById('email-status');try{await navigator.clipboard.writeText(document.getElementById('contact-address').textContent);status.textContent='Email copied.';}catch{status.textContent='Please select and copy the email address manually.';}});
})();
