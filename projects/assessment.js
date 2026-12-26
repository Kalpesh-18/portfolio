views.case3=[projects[3][0],`<div class="stage pipeStage" style="--glow:#594536">
<span class="stamp">EXHIBIT &nbsp; ${exhibitNumber(3)} · OFFLINE DEMO</span>
<div id="pipeApp">
<div class="pipeBar"><b>Asset assessment</b><span>Sample workspace</span></div>
<div id="pipeScreen"></div>
<div class="pipeBar"><button id="pipeReset">Reset demo</button><button id="pipeAction"></button></div>
</div></div>
<div class="story agentStory"><small>Engineering applications · Validation</small><h2 id="title">Asset Assessment</h2><div class="context27">Adapted from professional work. The demo uses fictional data and simplified workflows.</div>
<p>When an inspection revealed a defect, engineers needed to decide whether to keep equipment in service, repair it or retire it. Access to specialist assessments varied across teams. I helped validate the calculation outputs and deployed a web application that gives engineers a consistent way to request and review assessments.</p>
${tags(3)}
<h3>Try the engineer’s workflow</h3>
<p>Open a sample request, check an inspection record and follow it into the assessment history. The demo uses fictional records and preset results. It accepts no credentials and makes no operating recommendations.</p>
<div class="tabs" id="pipeSteps">${['Access','Request','Results','History'].map((s,i)=>'<button data-pipe="'+i+'">'+(i+1)+' · '+s+'</button>').join('')}</div>
<div id="pipeNote" class="evidence17" aria-live="polite"></div>
<h3>What changed for engineers</h3>
<p>Teams can use the same input fields and compare the same scenarios. A request ID connects the recorded inputs and results, so the next engineer can revisit the original assessment during a repair or retirement review.</p>
<details class="engineering"><summary>My role in validation and delivery</summary>
<p>I compared an existing engineering model’s output with reference calculations and test observations. I then deployed the interface and API with controlled access. Engineers could compare scenarios and revisit an earlier assessment without rebuilding it from scratch.</p></details>
${links(3)}</div>`];
function mountPipe(){
 const screen=$('#pipeScreen'),action=$('#pipeAction'),note=$('#pipeNote'),tabs=[...document.querySelectorAll('[data-pipe]')];
 const samples=[['Demo 14','Surface wear','Field record','A-014'],['Demo 27','Local indentation','Lab record','A-027']];
 let selected=0,stage=0,saved=[];
 const record=()=>samples[selected];
 function show(n){
  stage=n;
  const [pipe,defect,source,id]=record();
  tabs.forEach((b,i)=>{b.setAttribute('aria-current',i===n?'step':'false');b.disabled=i===2&&!saved.includes(selected)});
  action.textContent=['Enter demo →','View sample report →','Open history →','New request →'][n];
  const notes=[
  ['Controlled access','Access was limited to authorized users. This preview skips real sign-in.'],
  ['One request per assessment','The application collects asset specifications, prior use, operating conditions and defect measurements. Engineers can attach inspection images. Choose a fictional record to see its report.'],
  ['A common comparison','Engineers review baseline, measured defect and repair estimates at the same confidence setting. The example bars use a fictional index where the baseline equals 100. They do not represent cycles, trips or safe operating limits.'],
  ['Traceable results','Select a request ID to reopen its report. This preview keeps sample requests only while the exhibit is open. ']];
  note.innerHTML='<b>'+notes[n][0]+'</b><p>'+notes[n][1]+'</p>';
  if(n===0)screen.innerHTML='<div class="pipeIcon"><svg width="42" height="42" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M24 4 41 11V22Q41 36 24 44Q7 36 7 22V11Z"/><path d="m16 23 6 6 11-12"/></svg></div><h3>Engineer access</h3><p>Sample sign-in</p><p>Preview with a sample account</p>';
  if(n===1){
   screen.innerHTML='<label for="pipeRecord">Inspection record</label><select id="pipeRecord">'+samples.map(([p,d],i)=>'<option '+(i===selected?'selected':'')+'>'+p+' · '+d+'</option>').join('')+'</select><p>'+source+' · '+pipe+'</p><p>✓ Asset specifications and prior use<br>✓ Defect measurements<br>✓ Operating conditions</p>';
   $('#pipeRecord').onchange=e=>{selected=e.target.selectedIndex;show(1);$('#pipeRecord').focus({preventScroll:true})}
  }
  if(n===2)screen.innerHTML='<b>'+id+' · '+pipe+'</b><p>Illustrative life index · '+defect+'</p>'+['Baseline','Measured defect','Repair scenario'].map((label,i)=>'<div class="pipeRow">'+label+'<i style="--size:'+[[100,46,69],[100,58,74]][selected][i]+'%"></i></div>').join('');
  if(n===3){
   screen.innerHTML='<h3>Request history</h3>'+(saved.length?saved.map(i=>'<button class="pipeOpen" data-record="'+i+'">'+samples[i][3]+' · '+samples[i][0]+' ↗</button>').join(''):'<p>No sample reports yet. Open a request to create one.</p>');
   screen.querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=+b.dataset.record;show(2);action.focus({preventScroll:true})})
  }
 }
 tabs.forEach((b,i)=>b.onclick=()=>show(i));
 action.onclick=()=>{if(stage===1&&!saved.includes(selected))saved.unshift(selected);show([1,2,3,1][stage])};
 $('#pipeReset').onclick=()=>{selected=0;saved=[];show(0)};
 show(0)
}

