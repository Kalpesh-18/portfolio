const trip=$('#trip'),main=$('main'),home=$('.intro'),rail=$('.journey'),via=$('#via');
const pass=$('#passage'),car=$('#car'),coach=$('#coach'),valley=$('#valley'),ride=$('#ride');
for(const sign of [-1,1]){
 const add=(cls,x,content='')=>{let d=document.createElement('div');d.className=cls;d.style.left=x+'px';d.innerHTML=content;car.append(d);return d};
 for(let j=0;j<5;j++){
 const wing=add('wing',sign<0?-1110-j*1000:110+j*1000);
 wing.style.width='1001px';
 for(let i=0;i<4;i++)wing.insertAdjacentHTML('beforeend','<div class="window" style="'+(sign===1?'left':'right')+':'+(58+i*250)+'px"><b></b><em></em></div>');
 }
 add('edge',sign*110-21);add('jamb',sign*111-10);add('grip',sign*139-4);
}
const shell=document.createElement('div');shell.className='shell';
car.querySelectorAll('.wing,#roof,#lintel,#doors,#step').forEach(el=>shell.append(el));
car.prepend(shell);
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
let progress=0,target=0,previous=false,frameId=0,stamp=0,automatic=null;
const line=$('#line i'),insideScene=$('#rail'),fog=$('#mist'),shade=$('#shade'),left=$('#leftDoor'),right=$('#rightDoor');
let wasMid=null;
const reduced=()=>document.body.classList.contains('still');
const museum=$('#museum'),exhibits=$('#exhibits'),canvas=$('#arcade'),ctx=canvas.getContext('2d');
const limit=x=>Math.max(0,Math.min(6,x));
const next=(dir)=>limit(dir>0?Math.floor(progress+.045)+1:Math.ceil(progress-.045)-1);
const modelData=[null,
 ['Source passage',1,4,2],
 ['Signal drift',0,100,55,'The gold trace follows a synthetic sensor signal. The teal beads show its usual range.',v=>v===0?'The signal follows its baseline.':'The signal gradually shifts away from its baseline. Comparing similar operating conditions helps separate drift from a change in workload.'],
 ['Defect depth',0,80,45,'The amber outline marks a patch on a hollow pipe. Depth is shown as a percentage of wall thickness.',v=>'At this point, '+(100-v)+'% of the original wall thickness remains. Estimating service life also requires load history, material properties and defect geometry.']
];
function sculpture(c,id,yaw,pitch,v,mini=false,zoom=1){
 const {sin,cos,PI}=Math,g=c.getContext('2d'),W=c.width,H=c.height,S=zoom*Math.min(W,H)*(id===2&&!mini?.275:mini?.355:.32);
 g.clearRect(0,0,W,H);g.lineJoin='round';g.lineCap='round';
 const queue=[],a=cos(yaw),b=sin(yaw),d=cos(pitch),e=sin(pitch);
 function point([x,y,z]){
  let t=z*a-x*b,Z=t*d+y*e,k=S*6/(6-Z);
  return [W/2+k*(x*a+z*b),H/2+k*((y+(id===2?.0025*v:0))*d-t*e),Z,k]
 }
 function path(coords,fill,line,width=.009,bias=0){
  let ps=coords.map(point);
  queue.push([id===1?coords[0][1]*(e>=0?10:-10)+bias:ps.reduce((s,p)=>s+p[2],0)/ps.length+bias,()=>{
   g.beginPath();for(let p of ps)g.lineTo(p[0],p[1]);
   if(fill){g.closePath();g.fillStyle=fill;g.fill()}
   if(line){g.strokeStyle=line;g.lineWidth=width*S;g.stroke()}
  }])
 }
 function bead(xyz,r,gold){
  let [x,y,z,k]=point(xyz);r*=k;
  queue.push([z,()=>{
   let f=g.createRadialGradient(x-r*.4,y-r*.4,0,x,y,r);
   f.addColorStop(0,'#fffce2');f.addColorStop(.34,gold?'#ffc365':'#71d6cb');f.addColorStop(1,gold?'#883611':'#003432');
   g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()
  }])
 }
 if(id===1){
  for(let i=1;i<=4;i++){
   let y=(i-2.5)*.43,on=v===i,x=on?.18:-.08;
   const sheet=h=>[[-.84,-.57],[.84,-.57],[.84,.57],[-.84,.57]].map(([u,w])=>[u+x,h,w]);
   let top=sheet(y),bottom=sheet(y+.064),rim=on?'#ffe197':'#a2e8db';
   for(let j=0;j<4;j++){let n=(j+1)%4;path([top[j],top[n],bottom[n],bottom[j]],on?'#ad5418':'#145f61',rim,.006,e>=0?.1:-.1)}
   path(top,on?'#f6a638eb':'#137879c9',rim,.018,0);
   for(let j=0;j<6;j++){let z=-.38+j*.15;path([[x-.64,y-.01,z],[x+(j===0?.05:.64-.13*((i+j)%3)),y-.01,z]],null,on?'#753509':'#dbfff3',j===0?.047:.019,.2)}
  }
 }else if(id===2){
  for(let j=-4;j<=4;j++){
   let last;
   for(let i=0;i<=32;i++){
    let t=i/32,x=(t-.5)*2.38,y=.31*sin(t*PI*3.7+.15*j)+.046*j,z=j*.119;
    let p=[x,y,z];if(last)path([last,p],null,'#4ba29d',.011);
    bead(p,.044,false);last=p;
   }
  }
  let prev;
  for(let i=0;i<=40;i++){
   let t=i/40,p=[(t-.5)*2.38,.31*sin(t*PI*3.7)-.98*t*t*v/100,.04];
   if(prev)path([prev,p],null,'#ffbe4f',.034);
   if(i%2===0)bead(p,.066,true);prev=p
  }
 }else{
  const N=64,A=2*PI/N;
  function ring(x,t,inside=false){
   let r=inside?.405:.64-.235*v/100*Math.max(0,1-((x-.18)/.37)**2-((t+.34)/.53)**2);
   return [x,r*sin(t),r*cos(t)]
  }
  for(let j=0;j<N;j++){
   let t=(j-32)*A,u=t+A;
   for(let inner of [false,true]){
    const light=cos(t+.75+pitch),l=inner?19-10*light:41+17*light+24*Math.pow(Math.max(0,light),22);
    let facing=6*(sin(t+A/2)*e+cos(t+A/2)*a*d);if(inner?facing>.405:facing<.64)continue;let xs=inner?[-1,1]:[-1,-.23,...Array.from({length:17},(_,i)=>-.2+i*.048),1];
    for(let k=1;k<xs.length;k++){
     let x=xs[k-1],y=xs[k],p=ring(x,t,inner),q=ring(y,t,inner);
     let shade=l+(inner?0:210*(Math.hypot(q[1],q[2])-Math.hypot(p[1],p[2])));
     let color='hsl(23 63% '+shade+'%)';
     path([p,q,ring(y,u,inner),ring(x,u,inner)],color,color,.006,inner?-5:0)
    }
   }
   for(let x of [-1,1])if(-6*x*b*d>1)path([ring(x,t),ring(x,u),ring(x,u,true),ring(x,t,true)],'#efb278','#efb278',.006,5)
  }
  for(let j=0;j<64;j++){
   let edge=i=>ring(.18+.38*cos(i*A),-.34+.55*sin(i*A));
   let [,ey,ez]=edge(j);if(6*(ey*e+ez*a*d)>.41)path([edge(j),edge(j+1)],null,'#ffdf7c',.022,3)
  }
 }
 queue.sort((a,b)=>a[0]-b[0]);for(let item of queue)item[1]()
}
const angles=[null,[-.48,.5],[-.32,.43],[-.65,-.04]];
for(let id of [1,2,3]){
 let c=document.createElement('canvas');c.width=c.height=480;c.className='mini';c.style.left=[0,16,50,84][id]+'%';$('#hall').append(c);
 let [x,y]=angles[id],v=modelData[id][3],paint=()=>sculpture(c,id,x,y,v,true);
 paint();
 let btn=document.querySelector('.plinth[data-view="case'+(id===1?0:id)+'"]');
 // Ease toward the pointer in two axes, retaining the angle after a drag.
 let yaw=x,pitch=y,goalX=x,goalY=y,raf=0,held=null,slid=false;
 const tilt=(u,v)=>{
  goalX=u;goalY=Math.max(-1.12,Math.min(1.12,v));
  if(reduced()){yaw=goalX;pitch=goalY;sculpture(c,id,yaw,pitch,modelData[id][3],true);return}
  if(!raf)raf=requestAnimationFrame(settle)
 };
 function settle(){
  raf=0;
  if(!main.classList.contains('hall')||document.hidden||panel.open)return;
  const blend=reduced()?1:held?.46:.19;
  yaw+=(goalX-yaw)*blend;pitch+=(goalY-pitch)*blend;
  sculpture(c,id,yaw,pitch,v,true);
  if(Math.abs(yaw-goalX)+Math.abs(pitch-goalY)>.004)raf=requestAnimationFrame(settle)
 }
 btn.onpointerdown=e=>{
  slid=false;
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('span'))return;
  held={u:e.clientX,v:e.clientY,a:yaw,b:pitch};btn.setPointerCapture(e.pointerId)
 };
 btn.onpointermove=e=>{
  if(held){
   const dx=e.clientX-held.u,dy=e.clientY-held.v;
   if(Math.hypot(dx,dy)>5)slid=true;
   if(slid)tilt(held.a+dx*.013,held.b-dy*.009);
   return
  }
  if(reduced()||e.pointerType!=='mouse')return;
  const r=btn.getBoundingClientRect();
  tilt(x+.85*((e.clientX-r.left)/r.width-.5),y-.55*((e.clientY-r.top)/r.height-.5))
 };
 btn.onpointerup=btn.onlostpointercapture=()=>{if(held&&slid){x=goalX;y=goalY}held=null};
 btn.onpointercancel=()=>{held=null;slid=false;tilt(x,y)};
 btn.addEventListener('click',e=>{if(slid&&e.detail){e.preventDefault();e.stopPropagation()}slid=false});
 btn.onpointerleave=()=>{if(!held)tilt(x,y)};
 btn.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();x+=e.key==='ArrowRight'?.28:-.28;tilt(x,y)
 };
 btn.title='Drag or use left and right arrows to rotate. Select to open.';
 if(id!==1)continue;
 const [label,min,max,start,desc]=modelData[id];
 const [title,topic,glow,caption]=[null,
 ['Retrieval Lab','Operations AI · Document search','#336969','The source stack'],
 ['Telemetry Health','Machine learning · Time series','#24546a','A signal in motion'],
 ['Asset Assessment','Predictive modeling · Service life','#604536','Beneath the surface']][id];
 const controls=`<label class="flex knob" for="level">${label}<output id="reading"></output></label><input id="level" type="range" min="${min}" max="${max}" value="${start}">`;
 const skills=[null,['Text embeddings','Vector search','Prompt design','Source attribution'],['Python','SQL','Time-series analysis','Isolation Forest','Event detection'],['Model validation','Python','Web APIs','Cloud deployment']][id];
 const method=['','When an investigation needs supporting evidence, the agent can retrieve related incidents or search technical guidance. Follow one example from a question to a cited answer.','I use SQL to segment sensor readings by operating period, then apply statistical checks in Python and group persistent deviations into events.','I connected a web interface to an assessment service.'][id];
 const explore=id===1?`<label for="question">Trace a question through RAG</label><select id="question"></select>
 <div id="steps" aria-label="Query stages"></div><div id="explain" aria-live="polite"></div>
 <div class="walk"><button id="prior">← Back</button><button class="cta" id="advance"></button></div>
 <p class="note">Offline simulation · Fictional records, rule-based embeddings, computed cosine scores and a scripted LLM response.</p>`:
 `<h3>${id===2?'When does a signal drift?':'How much wall remains?'}</h3>
 <p>${desc}</p>${controls}<div id="insight" aria-live="polite"></div><small>Illustrative example</small>
 <details open><summary>${id===2?'From readings to an alert':'From inspection to a decision'}</summary><p>${id===2?'I compare readings from similar operating conditions, then look for deviations that persist. Grouping consecutive deviations into one event gives engineers a start time and duration to investigate.':'I compare a baseline estimate with scenarios for the measured defect and a potential repair. The slider isolates one input. The percentage here describes geometry only and cannot predict the number of trips left.'}</p></details>`;
 views[id===1?'retrieval':'case'+id]=[title,`<div class="stage" style="--glow:${glow}">
 <span class="stamp">${id===1?'OPERATIONS AI · RAG':'EXHIBIT '+exhibitNumber(id)}</span>
 <canvas tabindex="0" role="img" aria-label="3D ${title}. Rotate with arrow keys." id="model" width="1200" height="840"></canvas>
 <div hidden id="viz"></div><div class="caption" id="caption">${caption}</div><div class="flex"><span id="rotateHint">Drag to rotate · Arrow keys</span><button id="reset">↺ Reset</button></div></div>
 <div class="story"><small>${topic}</small><h2 id="title">${title}</h2><p>${method}</p><div class="skills">${skills.map(t=>'<span>'+t+'</span>').join('')}</div>${explore}
 ${id===1?'':links(id)}</div>`];
}

