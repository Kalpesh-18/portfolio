views.case0=[projects[0][0],`<div class="stage agentStage" style="--glow:#27585b">
<span class="stamp">EXHIBIT &nbsp; ${exhibitNumber(0)}</span>
<svg id="routing" viewBox="0 0 510 309" role="img" aria-label="Animated specialist selection"></svg>
<div id="agentCaption" class="caption"></div></div>
<div class="story agentStory"><small>Generative AI &nbsp; / &nbsp; Industrial operations</small>
<h2 id="title">Operations AI</h2><div class="context27">Adapted from professional work. The demo uses fictional data and simplified workflows.</div>
<p>I helped build and maintain an AI application that brings structured records and technical documents into one search. Engineers can ask a question, inspect the supporting evidence and follow up without switching between systems.</p>
${tags(0)}
<div class="tabs" id="agentModes"><button aria-pressed="true" id="sqlMode">Agent &amp; SQL</button><button data-view="retrieval">Retrieval Lab ↗</button></div>
<h3>Follow an investigation</h3>
<label for="scenario">Choose a question to see how the agent selects tools.</label>
<select id="scenario"><option>How many incidents affected Pump 7?</option><option>What work followed those incidents?</option><option>Which similar reports and guides should I read?</option></select>
<div class="tabs" id="pipeline">${['Request','Route','Inspect','Answer'].map((t,i)=>'<button data-step="'+i+'">'+(i+1)+' · '+t+'</button>').join('')}</div>
<div id="agentResult" aria-live="polite"></div>
<div class="flex"><button class="link" id="agentReset">Reset</button><button class="cta" id="agentNext">Continue →</button></div>
<p class="note">The example uses preset routes and runs offline.</p>
<h3>Why a valid query can still mislead</h3>
<p>One incident can have several maintenance records. Counting joined rows can inflate the failure count. Matching the wrong equipment can also produce a plausible answer. I used metadata to explain what each row represents and tested how joins affected counts.</p>
<div class="evidence17"><b>What I checked</b><p>I reviewed query execution, empty results and response times separately. A query that runs successfully can still answer the wrong question.</p></div>
<details class="engineering"><summary>How I grounded answers</summary><p>I worked on data preparation, agent tool selection and application delivery. Structured questions call for validated queries. Document questions call for retrieval and citations. The example above shows why an engineer needs to see the records behind an answer.</p></details>
${links(0)}</div>`];
function mountMaintenance(){
 const menu=$('#scenario'),out=$('#agentResult'),svg=$('#routing'),nextBtn=$('#agentNext');
 const tools=['Analytics','History','Similar cases','Guidance'],routes=[[0],[1],[2,3]];
 const rows=[['F17','Seal inspection'],['F17','Seal replacement'],['F21','Vibration check']];
 let step=0,distinct=true;
 function render(){
  const k=menu.selectedIndex,selected=routes[k],count=distinct?new Set(rows.map(r=>r[0])).size:rows.length;
  const node=(x,y,w,label,on)=>'<g transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="-20" width="'+w+'" height="40" rx="15" fill="'+(on?'#f7d399':'#16363c')+'" stroke="'+(on?'#fff3d7':'#66858a')+'"/><text text-anchor="middle" y="6" font-size="17" fill="'+(on?'#153334':'#c0d6d6')+'">'+label+'</text></g>';
  const path=(d,on)=>'<path d="'+d+'" fill="none" stroke="#69878b" stroke-width="1.5"/>'+(on?'<path class="signal17" d="'+d+'" fill="none" stroke="#ffda95" stroke-width="3"/>':'');
  svg.innerHTML=path('M255 46 V82',true)+tools.map((v,i)=>{
   const x=65+i*127,on=selected.includes(i);
   return path('M255 117 C255 150 '+x+' 129 '+x+' 174',on&&step>=1)+path('M'+x+' 212 C'+x+' 245 255 222 255 267',on&&step>=2)
  }).join('')+node(255,26,248,'User question',true)+node(255,100,218,'AI agent',step>=1)+tools.map((t,i)=>node(65+i*127,193,118,t,step>=1&&selected.includes(i))).join('')+node(255,283,234,'Answer + sources',step===3);
  const caption=['Authenticated request',selected.map(i=>tools[i]).join(' + '),'Inspect the evidence','Return to the engineer'][step];
  $('#agentCaption').textContent=caption;svg.setAttribute('aria-label',caption+'. Selected capabilities: '+selected.map(i=>tools[i]).join(', '));
  $('#pipeline').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',i===step?'step':'false'));
  nextBtn.textContent=['Route question →','Inspect evidence →','Show answer →','Start again ↺'][step];
  let text=['An authorized user asks a question. The agent uses the conversation context to interpret it.',
  ['A count needs structured analytics. The agent uses schema metadata to match Pump 7 to P-07 and draft a read-only SQL query.','An equipment history lookup connects work records to incidents for P-07. No document search is needed.','The agent selects two tools. Vector search retrieves similar reports and a document search retrieves relevant guidance.'][k],
  ['The same incident appears twice. Compare the two counting methods below.','The history tool returns three work records linked to two incidents.','Report F31 describes vibration on a similar pump. Guide G4 covers vibration troubleshooting. A similarity match alone cannot establish the cause.'][k],
  [distinct?'Pump 7 had two distinct incidents, F17 and F21. Three work records refer to them.':'The query returned three work records. Treating that as three incidents would count F17 twice.','F17 led to a seal inspection and replacement. F21 led to a vibration check. Sources include both incident histories.','Review report F31 alongside guide G4. Their shared symptom is vibration. Neither source confirms the cause of the current failure.'][k]][step];
  out.innerHTML='<p>'+text+'</p>';
  if(k===2&&step>0)out.insertAdjacentHTML('beforeend','<button class="row" data-view="retrieval">Trace retrieval in the lab</button>');
  if(step===2&&k<2)out.innerHTML+='<div class="record17">'+rows.map(r=>r.join(' · ')).join('<br>')+'</div>';
  if(step===2&&k===0){
   out.innerHTML+='<div class="tabs"><button aria-pressed="'+!distinct+'">Count rows</button><button aria-pressed="'+distinct+'">Count incidents</button></div><pre>SELECT COUNT('+(distinct?'DISTINCT incident_id':'*')+')\nFROM demo.work_records\nWHERE equipment_id = \'P-07\'</pre><strong>'+count+(distinct?' incidents':' work records')+'</strong><p class="note">Both queries pass a read-only check. Only the distinct count answers the question.</p>';
   out.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{distinct=!!i;render();out.querySelectorAll('button')[i].focus({preventScroll:true})})
  }
 }
 $('#sqlMode').onclick=()=>{menu.selectedIndex=step=0;distinct=true;render();menu.focus({preventScroll:true})};
 $('#pipeline').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{step=i;render()});
 menu.onchange=()=>{step=1;distinct=true;render()};
 nextBtn.onclick=()=>{step=(step+1)%4;render()};
 $('#agentReset').onclick=()=>{menu.selectedIndex=step=0;distinct=true;render()};render()
}

