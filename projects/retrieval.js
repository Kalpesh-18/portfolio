const axes=['Pump','Vibration','Guide','Seal','Check'];
const concepts=[/pump/i,/vibration/i,/guide/i,/seal/i,/check/i];
function embed(text){return concepts.map((r,i)=>r.test(text)?(i===0?.6:1):0)}
function cosine(a,b){return a.reduce((n,x,i)=>n+x*b[i],0)/(Math.hypot(...a)*Math.hypot(...b)||1)}
const chunks=archive.map(([name,text],i)=>({name,text,i,vector:embed(text)}));
function mountArchive(show,orient){
 const menu=$('#question'),info=$('#explain'),viz=$('#viz'),steps=['Query','Embed','Search','Prompt','Answer'];
 let step=0,keep=true;
 archive.forEach(r=>menu.add(new Option(r[2])));
 const tabs=$('#steps');
 steps.forEach((title,i)=>{let b=document.createElement('button');b.textContent=title;b.onclick=()=>go(i);tabs.append(b)});
 function go(n){
  step=n;
  let question=menu.value,v=embed(question);
  const ranked=chunks.map(r=>({...r,score:cosine(v,r.vector)})).sort((a,b)=>b.score-a.score||a.i-b.i);
  const top=ranked[0],context=ranked.slice(keep?0:1,2),fact=context.find(r=>r.score>.9999);
  const fmt=a=>'['+a.map(x=>x.toFixed(1)).join(', ')+']';
  const bars=a=>a.map((x,i)=>`<div class="axis"><span>${axes[i]}</span><i><b style="width:${100*x}%"></b></i>${x.toFixed(1)}</div>`).join('');
  const tag=r=>'[0'+(r.i+1)+']';
  const answer=fact?archive[fact.i][3]+' '+tag(fact):'The supplied records don’t answer that question.';
  const panels=[
   ['Start with a question','This illustration uses four fictional passages with source IDs and precomputed embeddings. At query time, the system needs to find the right passage even when the wording changes.','Four indexed passages'],
   ['Encode the query','The same encoder maps the question and each passage into a shared vector space. This small demo assigns weights to five concepts using rules. A trained embedding model learns many more dimensions.', 'Query embedding'],
   ['Find the closest passages','In this simulation, I rank passages by cosine similarity and retrieve the top two. Cosine measures the angle between vectors. A score near 1 means they point in similar directions. The score is not a probability.', 'Cosine similarity'],
   ['Build the LLM prompt','I combine the original question, the retrieved text and its source IDs. Only the text and instructions go into this prompt. Try removing the best match before continuing.', 'Context sent to the LLM'],
   ['Return a cited answer','The language model uses the supplied evidence to compose a response. The application returns it with a citation so the user can inspect the source. Here a scripted response simulates that step.', 'LLM → User']
  ];
  let [head,body,caption]=panels[n];
  Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-current',i===n?'step':'false'));
  $('#model').hidden=n!==0;viz.hidden=n===0;
  $('#caption').textContent=caption;
  $('#rotateHint').textContent=n===0?'Drag to rotate · Arrow keys':'Step 0'+(n+1)+' / 05';
  show(top.i+1);
  viz.innerHTML=['',
   '<div class="matrix">'+bars(v)+'<code>'+fmt(v)+'</code></div>',
   '<div class="matrix">'+ranked.map(r=>`<div class="axis scorebar"><span>${r.name}</span><i><b style="width:${100*r.score}%"></b></i>${r.score.toFixed(2)}</div>`).join('')+'</div>',
   '<div class="packet"><b>System</b> Use only the evidence. Cite the source or say what’s missing.<b>Evidence</b>'+context.map(r=>tag(r)+' '+r.text).join('<br>')+'<b>User</b>'+question+'</div>',
   '<div class="packet"><b>User</b>'+question+'<b>Assistant</b>'+answer+'</div>'
  ][n];
  info.innerHTML='<h3>'+head+'</h3><p>'+body+'</p>'+[
   '<div class="proof">Look for the amber sheet. It represents the best match in this example.</div>',
   '<div class="proof">The same encoder gives “'+top.text+'” the vector <code>'+fmt(top.vector)+'</code>.</div>',
   '<div class="proof"><code>cos(q, d) = (q · d) / (‖q‖ ‖d‖)</code><br>'+ranked.slice(0,2).map(r=>tag(r)+' '+r.text).join('<br>')+'</div>',
   '<label class="proof"><input id="keep" type="checkbox" '+(keep?'checked':'')+'> Include '+top.name+' '+tag(top)+'</label>',
   '<div class="proof">'+(fact?'Source '+tag(fact)+' · '+fact.name+'<br>“'+fact.text+'”':'The strongest source was excluded. Go back to Prompt and restore it to see the cited answer.')+'</div>'
  ][n];
  if(n===3)$('#keep').onchange=e=>{keep=e.target.checked;go(3);$('#keep').focus({preventScroll:true})};
  $('#prior').disabled=n===0;$('#advance').textContent=['Embed query →','Run similarity search →','Build prompt →','See LLM response →','Replay ↺'][n];
 }
 menu.onchange=()=>{keep=true;go(0)};
 $('#advance').onclick=()=>{if(step===4)keep=true;go((step+1)%5)};
 $('#prior').onclick=()=>go(Math.max(0,step-1));
 $('#reset').onclick=()=>{orient();menu.selectedIndex=0;menu.onchange()};go(0)
}
function mountModel(id){
 let c=$('#model'),range=id===1?{value:1}:$('#level'),[x,y]=angles[id],drag=null,frame=0;
 function paint(){frame=0;sculpture(c,id,x,y,+range.value)}
 function turn(dx,dy){x+=dx;y=Math.max(-1.45,Math.min(1.45,y+dy));if(!frame)frame=requestAnimationFrame(paint)}
 c.onpointerdown=e=>{if(!e.isPrimary)return;c.setPointerCapture(e.pointerId);drag=e};
 c.onpointermove=e=>{if(drag&&drag.pointerId===e.pointerId){turn((e.clientX-drag.clientX)*.012,(drag.clientY-e.clientY)*.012);drag=e}};
 c.onlostpointercapture=c.onpointercancel=c.onpointerup=()=>drag=null;
 c.onkeydown=e=>{let dir={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[e.key];if(dir){e.preventDefault();turn(...dir)}};
 if(id===1){mountArchive(n=>{range.value=n;turn(0,0)},()=>{[x,y]=angles[id]});return}
 range.oninput=()=>{
  let n=+range.value,f=modelData[id][5];
  $('#reading').textContent=n+'%';
  $('#caption').textContent=id===2?n+'% drift intensity':(100-n)+'% wall remaining';$('#insight').textContent=f(n);turn(0,0)
 };
 $('#reset').onclick=()=>{[x,y]=angles[id];range.value=modelData[id][3];range.oninput()};
 range.oninput()
}
