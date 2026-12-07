(() => {
 const scene=document.getElementById('hero-human');
 if(!scene)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const reset=()=>{scene.style.setProperty('--mx','0px');scene.style.setProperty('--my','0px');scene.style.setProperty('--tilt','0deg');};
 scene.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=scene.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;scene.style.setProperty('--mx',`${x*16}px`);scene.style.setProperty('--my',`${y*12}px`);scene.style.setProperty('--tilt',`${x*3}deg`);});
 scene.addEventListener('pointerleave',reset);reduced.addEventListener('change',reset);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>scene.classList.toggle('weightless-paused',!entry.isIntersecting)).observe(scene);
})();
