additionalProjects.forEach((item,k)=>{
 const id=8+k,[title,summary]=projects[id];
 views['case'+id]=[title,`<div class="stage loanStage" style="--glow:#23575a"><span class="stamp">EXHIBIT ${exhibitNumber(id)}</span><div style="max-width:85%;text-align:center;padding:3em 0"><div class="caption">${title}</div><p>${summary}</p></div></div><div class="story"><small>${groups[categories[id]]}</small><h2 id="title">${title}</h2>${tags(id)}${item.sections.map(([heading,text])=>'<h3>'+safeText(heading)+'</h3><p>'+safeText(text)+'</p>').join('')}${links(id)}</div>`]
});
function cards(filter=-1){
 return '<div class="cards">'+route.filter(i=>filter===-1||categories[i]===filter).map(i=>`<button data-view="case${i}"><small>${groups[categories[i]]}</small><strong>${projects[i][0]} ↗</strong><span>${techniques[i].join(' · ')}</span></button>`).join('')+'</div>'
}
views.work=['My work','<div class="tabs">'+['All '+route.length,...groups].map((g,i)=>'<button data-filter="'+(i-1)+'" aria-pressed="'+(i===0)+'">'+g+'</button>').join('')+'</div><div id="results">'+cards()+'</div>'+row('skills','Skills')];
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-filter]');if(!b)return;
 document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',b===el));
 $('#results').innerHTML=cards(+b.dataset.filter)
});
const shelf=$('#toolbox');
function pickSkill(index){
 Array.from(shelf.children).forEach((el,k)=>el.setAttribute('aria-pressed',k===index));
 $('#skillList').textContent=toolkit[index][1]
}
toolkit.forEach(([title],k)=>{const b=document.createElement('button');b.textContent=title;b.onclick=()=>pickSkill(k);shelf.append(b)});
pickSkill(0);
views.skills=['Skills',`<div id="catalog27"><label for="search27">Find a skill</label><div class="find27"><input type="search" id="search27" placeholder="Try SQL or OCR" autocomplete="off"><button type="button" id="clear27">Clear</button></div><div id="found27" role="status"></div>${toolkit.map(([name,,groups])=>`<section class="family27"><h3>${name}</h3>${groups.map(([label,items])=>`<div class="topic27"><h4>${label}</h4><div class="skills">${items.split(',').map(t=>'<span>'+t+'</span>').join('')}</div></div>`).join('')}</section>`).join('')}</div>`];
function mountSkills(){
 const search=$('#search27'),catalog=$('#catalog27'),norm=s=>s.toLowerCase().replace(/[^a-z0-9²]/g,'');
 function filter(){
 const key=norm(search.value),query=({ml:'machinelearning',genai:'generativeai',dl:'deeplearning',sklearn:'scikitlearn',r2:'r²',js:'javascript'})[key]||key;let count=0;
 catalog.querySelectorAll('.family27').forEach(f=>{
 let visible=false;
 f.querySelectorAll('.topic27').forEach(g=>{
 const match=[f.querySelector('h3'),g.querySelector('h4')].some(h=>norm(h.textContent).includes(query));
 let any=false;
 g.querySelectorAll('span').forEach(s=>{s.hidden=!match&&!norm(s.textContent).includes(query);if(!s.hidden){count++;any=true}});
 g.hidden=!any;visible||=any
 });f.hidden=!visible
 });
 $('#found27').textContent=!query?'':count?count+' matching skill'+(count===1?'':'s'):'No matches. Try another term or clear the search.'
 }
 search.oninput=filter;$('#clear27').onclick=()=>{search.value='';filter();search.focus()}
}
$('#experiments').innerHTML=route.slice(0,8).map((i,k)=>'<button data-view="case'+i+'"><span>0'+(k+1)+'</span>'+projects[i][0]+'</button>').join('');
const tiles28=$('#experiments');
for(const [index,tile] of Array.from(tiles28.children).entries()){
 const light=()=>tiles28.dataset.highlight=index+1,off=()=>tiles28.dataset.highlight=0;
 tile.onpointerenter=tile.onfocus=light;tile.onpointerleave=tile.onblur=off
}
const email='kahire182001@gmail.com';
views.contact=['Let’s connect',intro+`<p><button type="button" class="cta" id="emailMe">Email me ↗</button></p>
<div class="profiles"><a href="https://www.linkedin.com/in/kalpesh-ahire-430a42192/">LinkedIn ↗</a><a href="https://github.com/Kalpesh-18">GitHub ↗</a><a href="https://leetcode.com/u/kalpesh-ahire18/">LeetCode ↗</a><a href="https://www.kaggle.com/kalpeshahire">Kaggle ↗</a></div>
<form id="note"><label>Your name<input name="sender" autocomplete="name" required maxlength="80"></label><label>Your email<input name="reply" type="email" autocomplete="email" required maxlength="150"></label><label>Message<textarea name="message" rows="4" maxlength="1000" required></textarea></label>
<button type="submit" class="cta">Open email draft ↗</button><button type="button" id="copyDraft">Copy draft</button><p class="note" id="status" role="status">Review and send in your email app. You can also copy the draft into webmail.</p><textarea aria-label="Email draft" id="fallback" readonly hidden></textarea></form>`];
let draft={};
function setupContact(){
 $('#emailMe').onclick=()=>{location.href='mailto:'+email};
 const f=$('#note');
 for(const a of f.querySelectorAll('[name]'))a.value=draft[a.name]||'';
 f.oninput=()=>draft=Object.fromEntries(new FormData(f));
 const message=()=>f.elements.message.value.trim()+'\n\n'+f.elements.sender.value.trim()+'\n'+f.elements.reply.value;
 f.onsubmit=e=>{e.preventDefault();location.href='mailto:'+email+'?subject='+encodeURIComponent('Portfolio enquiry from '+f.elements.sender.value.trim())+'&body='+encodeURIComponent(message())};
 $('#copyDraft').onclick=async()=>{
  if(!f.reportValidity())return;
  const body='To '+email+'\n\n'+message(),status=$('#status'),fallback=$('#fallback');
  try{await navigator.clipboard.writeText(body);status.textContent='Draft copied. Paste it into your email app.'}
  catch{fallback.hidden=false;fallback.value=message();fallback.select();status.textContent='Copy the selected text into your email app.'}
 };
 document.querySelectorAll('.profiles a').forEach(a=>{a.target='_blank';a.rel='noopener'})
}
