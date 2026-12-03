(async()=>{
 const gallery=document.getElementById('project-gallery'), featured=document.getElementById('featured-work');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const art=(p,i)=>`<div class="showcase-art art-${p.category.split(' ')[0]}">${p.thumbnail?`<img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" loading="lazy">`:`<span class="showcase-number">${String(i+1).padStart(2,'0')}</span><span class="showcase-symbol" aria-hidden="true">${p.category.includes('xr')?'◈':p.category==='other'?'◎':'✦'}</span><small>Concept graphic · media pending</small>`}</div>`;
 const link=p=>`projects/project.html?id=${encodeURIComponent(p.id)}`;
 try{
 const res=await fetch('data/projects.json');if(!res.ok)throw Error('Data unavailable');const data=await res.json();
 featured.innerHTML=data.filter(p=>p.featured).map((p,i)=>`<article class="showcase-feature ${i===0?'showcase-main':''}"><a class="showcase-media-link" href="${link(p)}" aria-label="Explore ${esc(p.title)}">${art(p,i)}</a><div class="showcase-copy"><span class="showcase-kicker">${i===0?'FEATURED PROJECT':esc(p.tagline)}</span><h3>${esc(p.title)}</h3><p>${esc(p.overview)}</p><a class="showcase-link" href="${link(p)}">Explore project ↗</a></div></article>`).join('');
 function render(filter){const selected=data.filter(p=>filter==='all'||p.category.split(' ').includes(filter));gallery.innerHTML=selected.map(p=>`<article class="showcase-card"><a href="${link(p)}" class="showcase-media-link" aria-label="Explore ${esc(p.title)}">${art(p,data.indexOf(p))}</a><div class="showcase-copy"><span class="showcase-kicker">${esc(p.tagline)}</span><h3><a href="${link(p)}">${esc(p.title)}</a></h3><p>${esc(p.tech)}</p><a class="showcase-link" href="${link(p)}">View project ↗</a></div></article>`).join('');document.getElementById('project-count').textContent=`${selected.length} projects`;}
 render('all');document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.filter)));
 }catch(e){document.getElementById('project-status').textContent='Projects could not load. Please use a local web server or GitHub Pages.';}
})();
