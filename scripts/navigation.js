const $=s=>document.querySelector(s),panel=$('#panel'),motion=$('#motion'),media=matchMedia('(prefers-reduced-motion: reduce)');
function setMotion(paused){motion.setAttribute("aria-pressed",String(paused));document.body.classList.toggle('still',paused);motion.textContent=media.matches?'Reduced motion':paused?'▷  Resume motion':'Ⅱ  Pause motion';motion.disabled=media.matches}
setMotion(media.matches);media.addEventListener('change',()=>setMotion(media.matches));motion.onclick=()=>setMotion(!document.body.classList.contains('still'));
for(let i=0;i<13;i++){let d=document.createElement('i');d.style.cssText='left:'+(39+Math.random()*59)+'%;top:'+(16+Math.random()*84)+'%;animation-delay:-'+Math.random()*10+'s;animation-duration:'+(7+Math.random()*7)+'s';$('#dust').append(d)}
const row=(v,t)=>'<button class="row" data-view="'+v+'">'+t+'</button>';
const intro='<p>Data Scientist &amp; AI Engineer · Pune, India<br>Open to international relocation</p>';
const paper=`<a href="https://doi.org/10.1201/9781003430421-78" target="_blank" rel="noopener">Student Identity Verification Solution Using Verifiable Credentials and Solana Blockchain ↗</a><p>Harishkumar Choudhary, Kalpesh Ahire and Rohini Sarode · 2024</p>`;
const tags=i=>'<div class="skills">'+techniques[i].map(t=>'<span>'+t+'</span>').join('')+'</div>';
// Keep built-in IDs stable. Change this list to curate My work.
const route=[0,2,3,4,5,6,7];
const safeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const item of additionalProjects){
 const id=projects.push([safeText(item.title),safeText(item.summary)])-1;
 techniques[id]=item.skills.map(safeText);categories[id]=Math.max(0,groups.indexOf(item.group));route.push(id)
}
const exhibitNumber=i=>String(route.indexOf(i)+1).padStart(2,'0')+' / '+String(route.length).padStart(2,'0');
const engineeringNotes={
 6:['What does a verifier need to establish?','An employer checks the issuer and the signed claim. The student chooses which credential to share.','A valid student credential alone cannot establish enrollment in a specific course.']
};
function links(i){
 const pos=route.indexOf(i),prev=route[(pos+route.length-1)%route.length],nextId=route[(pos+1)%route.length];
 const [heading,method,interpretation]=engineeringNotes[i]||[];
 return (!heading?'':'<details class="engineering"><summary>Technical deep dive</summary><h3>'+heading+'</h3><p>'+method+'</p><p>'+interpretation+'</p></details>')+
 '<div class="siblings"><button data-sibling="'+prev+'"><small>← Previous</small>'+projects[prev][0]+'</button><button data-sibling="'+nextId+'"><small>Next →</small>'+projects[nextId][0]+'</button></div>'+
 '<div class="footlinks">'+row('work','All projects')+row('skills','Skills')+'</div>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-sibling]');
 if(!b||changing||waiting)return;
 changeScreen(()=>{
  pages[depth-1]={key:'case'+b.dataset.sibling};renderPage(depth,true)
 })
});
const views={
experience:['My experience',`<div class="career">
<small>SLB · Pune · January 2023 – Present</small>
<h3>Data Scientist</h3>
<p>Three decisions I’ve helped engineers make, from finding the right records to weighing a repair.</p>
${[
['Which past failures are relevant?', 'Generative AI', 'An investigation often starts with a question that spans incident reports, maintenance records and technical guidance.', 'I helped build and maintain a Python agent that chooses between SQL, equipment history and document retrieval. I worked on matching equipment identifiers and checking the level of detail in joins so one incident wouldn’t be counted twice.', 'Engineers can follow an answer back to the records behind it and flag a mismatch for review.',0,'Operations AI'],
['Which signals deserve a closer look?', 'Machine learning', 'A spike during startup can look like a fault. Missing samples can make the same signal look quiet.', 'I separated steady operation from transitions, checked how signals changed together and used Isolation Forest to score unusual combinations. I grouped related detections into events and checked them against historical failures.', 'Engineers get a severity-ranked list of time windows to inspect after a job.',2,'Telemetry Health'],
['What would a repair change?', 'Model validation & deployment', 'Engineers needed a consistent way to compare continued use, repair and retirement of damaged equipment.', 'I checked the fatigue model’s outputs against established calculations and test results. I deployed the assessment app with Azure Static Web Apps, Azure Functions and multifactor authentication.', 'Authorized users can compare service-life estimates for different scenarios and revisit the assessment when deciding what to do next.',3,'Asset Assessment']
].map(([q,area,problem,work,result,id,label],i)=>`<details ${i===0?'open':''}><summary><span><small>${area}</small>${q}</span></summary><div class="account"><p>${problem}</p><b>My contribution</b><p>${work}</p><b>What changed</b><p>${result}</p><button class="link" data-view="case${id}">${label} ↗</button></div></details>`).join('')}
<small>Mastercard · May – July 2022</small><h3>Software Engineering Intern</h3><p>I helped split a large API into Spring Boot microservices. I used the facade pattern to simplify calls across services and JPA repositories to manage data access.</p><h3>Education</h3><p>B.Tech · Computer Engineering<br>COEP · 2023</p><p>M.Tech · Artificial Intelligence<br>BITS Pilani · Expected 2028</p></div>`],

menu:['Menu',row('work','Work')+row('skills','Skills')+row('writing','Writing & research')+row('overview','Recruiter view')+row('resume','Resume')+row('contact','Contact')],
resume:['Kalpesh Ahire',intro+'<small>Resume preview</small><h3>SLB · Data Scientist</h3><p>January 2023 – Present</p><p>Built AI systems for operational data access, automated document processing and equipment health monitoring. Developed batch data pipelines and automated deployment workflows.</p><h3>Core skills</h3><p>Python, SQL, Gemini, RAG, MCP, BigQuery, scikit-learn, time-series analysis, Docker and CI/CD.</p><h3>Education</h3><p>M.Tech in Artificial Intelligence · BITS Pilani, expected 2028<br>B.Tech in Computer Engineering · COEP, 2023</p>'],
};
const pdfUrl='Resume.pdf';
const pdfLink='<a class="cta" download="Resume.pdf" href="'+pdfUrl+'">Download résumé ↓</a>';
views.resume[1]=pdfLink+'<a target="_blank" rel="noopener" href="'+pdfUrl+'">View PDF ↗</a>'+views.resume[1].replace('Resume preview','Professional summary');
views.overview=['Kalpesh Ahire',`<div class="brief">
 <div class="bio"><small>Recruiter view &nbsp; / &nbsp; Pune, India</small><h2 id="title">Kalpesh Ahire</h2>
 <p class="position">Data Scientist at SLB · Since 2023</p>
 <p>I build AI solutions for engineering teams. My work spans agents that search maintenance records, models that flag unusual sensor patterns and tools that help engineers compare repair options.</p>
 <p><b>Looking for</b> Generative AI, AI engineering, machine learning and data science roles. Open to relocating worldwide.</p>
 <div class="fast">${pdfLink}<button class="link" data-view="contact">Get in touch ↗</button></div>
</div>
 <div class="evidence">
 <small>Selected work</small>
 ${[[0,'Operations AI','Tool calling · Text-to-SQL · RAG'],[2,'Telemetry Health','Python · Time series · Isolation Forest'],[3,'Asset Assessment','Model validation · Web deployment'],[6,'Student Identity Verification','Verifiable credentials · Solana']].map(([i,n,t])=>'<button class="row" data-view="case'+i+'"><span>'+n+'<em>'+t+'</em></span></button>').join('')}
 <div class="fast"><button class="link" data-view="work">All projects</button><button class="link" data-view="skills">Skills</button><button class="link" data-view="experience">Experience & education</button></div>
 </div></div>`];

// Keep each open panel's live DOM so forms, filters and demos survive Back.
let pages=[],depth=0,waiting=false,changing=false;
const backBtn=$('#briefBack'),closeBtn=$('#close'),content=$('#content');
const flow=Date.now();
let useHistory=true;
try{history.replaceState({flow,depth:0},'')}catch{useHistory=false}
function changeScreen(update){
 if(reduced()){update();return}
 if(document.startViewTransition){
  changing=true;
  document.startViewTransition(()=>{try{update()}finally{changing=false}});
 }else{
  update();
  (panel.open?content:main).animate([{opacity:.35},{opacity:1}],{duration:260})
 }
}
function renderPage(next,replace=false){
 const old=replace?null:pages[depth-1];
 if(old){
  old.top=panel.scrollTop;old.focus=document.activeElement;
  old.nodes=[...content.childNodes];content.replaceChildren()
 }
 depth=next;
 if(!depth){panel.close();return}
 const page=pages[depth-1],v=page.key,room=v==='retrieval'||v.startsWith('case'),prev=pages[depth-2];
 backBtn.hidden=!prev;
 $('#recruiterHome').hidden=!pages.slice(0,depth-2).some(p=>p.key==='overview')||depth<3;
 backBtn.textContent='← '+(prev?({overview:'Recruiter view',work:'My work',experience:'Experience',case0:'Operations AI',menu:'Menu',writing:'Writing'}[prev.key]||'Back'):'Back');
 closeBtn.setAttribute('aria-label',prev?'Back to '+backBtn.textContent.slice(2):'Close');
 panel.classList.toggle('quick',v==='overview');
 panel.classList.toggle('showroom',room);
 if(page.nodes)content.replaceChildren(...page.nodes);
 else{
  let [title,body]=views[v];
  content.innerHTML=(room||v==='overview')?body:'<h2 id="title">'+title+'</h2>'+body
 }
 if(!panel.open)panel.showModal();
 panel.querySelectorAll('button[data-view]').forEach(b=>b.setAttribute('aria-haspopup','dialog'));
 if(!page.nodes){
  if(v==='codebook')window.refreshCodebook();if(v==='contact')setupContact();if(v==='skills')mountSkills();
  if(room){const i=v==='retrieval'?1:+v.slice(4);if(additionalProjects[i-8]?.demo==='statgo')mountStatGo();else if(i===0)mountMaintenance();else if(i===2)mountTelemetry();else if(i===3)mountPipe();else if(i===4)mountOrders();else if(i===5)mountLoans();else if(i===6)mountIdentity();else if(i===7)mountRig();else if(i===1)mountModel(i);}
 }
 panel.scrollTop=page.top||0;
 (page.focus?.isConnected?page.focus:prev?backBtn:closeBtn).focus({preventScroll:true})
}
function openView(key){
 if(changing||waiting||!views[key])return;
 pages.length=depth;pages.push({key});
 if(useHistory)try{history.pushState({flow,depth:depth+1},'')}catch{useHistory=false}
 changeScreen(()=>renderPage(depth+1))
}
// Local navigation works even in viewers that suppress history events.
let syncTimer;
function alignHistory(steps){
 if(!useHistory)return;
 waiting=true;
 try{
  syncTimer=setTimeout(()=>{waiting=false;useHistory=false},600);
  history.go(-steps)
 }catch{clearTimeout(syncTimer);waiting=useHistory=false}
}
function returnTo(next){
 if(next<0||next>=depth||changing||waiting)return;
 const steps=depth-next;
 changeScreen(()=>{renderPage(next);alignHistory(steps)})
}
function goBack(){returnTo(depth-1)}
$('#recruiterHome').onclick=()=>returnTo(pages.findIndex(p=>p.key==='overview')+1);
window.addEventListener('popstate',e=>{
 clearTimeout(syncTimer);waiting=false;
 if(!useHistory||e.state?.flow!==flow||e.state.depth>pages.length)return;
 if(e.state.depth!==depth)changeScreen(()=>renderPage(e.state.depth))
});
backBtn.onclick=closeBtn.onclick=goBack;
panel.addEventListener('cancel',e=>{e.preventDefault();goBack()});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-view]');
 if(b)openView(b.dataset.view);
 else if(e.target===panel){
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)goBack()
 }
});


// Prepare distant scenery after the first paint, or immediately on travel.
function warmRooms(){document.documentElement.classList.remove('warming')}
if(document.documentElement.classList.contains('warming')){
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(window.requestIdleCallback)requestIdleCallback(warmRooms,{timeout:1400});else setTimeout(warmRooms,180)}))
}
