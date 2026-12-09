const nav=document.getElementById("nav");
document.getElementById("menu").addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const grid=document.getElementById("projectGrid");
let allProjects=[];
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(filter="all"){
 const list=allProjects.filter(p=>filter==="all" || (p.category||"").toLowerCase().includes(filter.toLowerCase()) || (p.tech||[]).some(t=>t.toLowerCase().includes(filter.toLowerCase())));
 grid.innerHTML=list.map(p=>`<article class="project-card"><span class="project-type">✦ ${esc(p.category||"PROJECT")}</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="tech">${(p.tech||[]).map(t=>`<span>${esc(t)}</span>`).join("")}</div><a class="project-link" href="${/^https?:\/\//i.test(p.link||"")?esc(p.link):"#contact"}">VIEW DETAILS ↗</a></article>`).join("")||"<p>No projects in this category yet.</p>";
}
fetch("/api/projects").then(r=>r.json()).then(data=>{allProjects=data;render();}).catch(()=>grid.innerHTML="<p>Could not load projects. Refresh the page.</p>");
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");render(b.dataset.filter);});
document.getElementById("contactForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget,status=document.getElementById("status");status.textContent="Sending...";
 try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not send.");status.textContent=d.message;form.reset();}
 catch(err){status.textContent=err.message;}
});