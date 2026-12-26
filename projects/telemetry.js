views.case2=[projects[2][0],`<div class="stage healthStage" style="--glow:#214953">
<span class="stamp">EXHIBIT &nbsp; ${exhibitNumber(2)} · SYNTHETIC REPLAY</span>
<svg id="phmPlot" viewBox="0 0 550 312" role="img" aria-label="Three synthetic jobs with two normalized signals. The signals track together, then separate briefly, then for longer."></svg>
<div class="phmControls"><button id="phmPlay">Replay</button><input type="range" min="0" max="100" value="100" id="phmTime" aria-label="Position in recorded jobs"><output id="phmPct" for="phmTime">100%</output></div>
</div>
<div class="story agentStory"><small>Industrial analytics · Post-job screening</small><h2 id="title">Telemetry Health</h2><div class="context27">Adapted from professional work. The demo uses fictional data and simplified workflows.</div>
<p>I helped engineers prioritize equipment inspections by turning noisy sensor histories into a short list of events. The challenge was distinguishing unusual behavior from normal changes in operating state.</p>
${tags(2)}
<h3>Compare three recorded runs</h3>
<p>Follow two electrical signals on a common scale. The teal and amber traces move together at first. Watch where they separate and how long the difference lasts.</p>
<div class="tabs" id="phmTabs">${['Run 1','Run 2','Run 3'].map((label,i)=>'<button data-run="'+i+'">'+label+'</button>').join('')}</div>
<div id="phmRead" class="evidence17" aria-live="polite"></div>
<p class="note">Synthetic replay with a simplified comparison rule. The recordings illustrate a possible progression. They do not reproduce field data or run the trained model.</p>
<h3>Which samples count?</h3>
<p>I aligned signals recorded at different rates and separated steady operation from transitions. A missing sample and a measured zero carry different information, so I treated gaps separately.</p>
<details class="engineering"><summary>From signals to a review queue</summary>
<h3>Individual signals</h3><p>Univariate checks flagged values outside expected ranges, implausible readings and unusual sampling rates.</p>
<h3>Relationships and unusual combinations</h3><p>Bivariate analysis checked whether two electrical signals still behaved as expected together. An Isolation Forest trained mainly on healthy operating data scored unusual combinations of engineered features.</p>
<h3>Event severity</h3><p>Consecutive detections became events. Depending on the detector, duration or count informed severity. Consolidating the results gave engineers an overall equipment health level for review.</p></details>
<details class="engineering"><summary>Validation and limitations</summary><p>I compared the results with historical events. The output helped engineers decide which recordings to inspect first. Sensor noise and incomplete histories still require judgment.</p></details>
${links(2)}</div>`];
function mountTelemetry(){
 const plot=$('#phmPlot'),play=$('#phmPlay'),slider=$('#phmTime'),pct=$('#phmPct'),read=$('#phmRead'),tabs=[...document.querySelectorAll('[data-run]')];
 const x=i=>20+5.1*i;
 const samples=[0,1,2].map(j=>Array.from({length:101},(_,i)=>{
  const a=5*Math.sin(i*.23+j)+2*Math.sin(i*1.21)+1.6*Math.cos(i*2.71);
  const excursion=j===0?0:j===1?Math.max(0,1-Math.abs(i-72)/8)*18:Math.min(1,Math.max(0,(i-55)/9))*22;
  return [a,a+2.1*Math.sin(i*.71+j)+excursion]
 }));
 const gap=i=>i>=37&&i<=41;
 const flag=(r,i)=>i>=10&&i<=92&&!gap(i)&&Math.abs(r[i][0]-r[i][1])>10;
 const events=samples.map(r=>{const spans=[];r.forEach((_,i)=>{if(flag(r,i)){if(!flag(r,i-1))spans.push([i,i]);else spans.at(-1)[1]=i}});return spans});
 let selected=2,frame=0,t=100,last=0;
 const path=(r,c,j)=>r.map((v,i)=>gap(i)?'':(i===0||i===42?'M':'L')+x(i).toFixed(1)+' '+(75+86*j-v[c]).toFixed(1)).join(' ');
 const traces=samples.map((r,j)=>[0,1].map(c=>'<path d="'+path(r,c,j)+'" stroke="'+(c?'#ffcb7d':'#64e6ce')+'" stroke-width="2.6" fill="none"/>').join('')).join('');
 plot.innerHTML=`<defs><clipPath id="screen19"><rect id="played19" width="530" height="310"/></clipPath></defs>
 <g fill="#eef5e9" font-size="16"><text x="20" y="20" fill="#64e6ce">Signal A</text><text x="115" y="20" fill="#ffcb7d">Signal B</text><text x="530" y="20" text-anchor="end">Normalized · Job progress →</text>
 ${samples.map((r,j)=>`<rect id="band${j}" x="10" y="${30+86*j}" width="530" height="79" rx="9" fill="#fff" opacity=".04"/><text x="21" y="${50+86*j}">Run 0${j+1}</text><line x1="20" x2="530" y1="${75+86*j}" y2="${75+86*j}" stroke="#ffffff33" stroke-dasharray="4 5"/>`).join('')}
 <path d="M20 54h51v226H20z M489 54h41v226h-41z" fill="#dae5ed" opacity=".07"/>
 <rect x="207" y="31" width="25" height="250" fill="#041e29" opacity=".82"/>
 <text x="20" y="303">Startup</text><text x="219" y="303" text-anchor="middle">Gap</text><text x="530" y="303" text-anchor="end">Shutdown</text></g>
 <g opacity=".14">${traces}</g>
 <g clip-path="url(#screen19)">${events.map((ss,j)=>ss.map(([a,b])=>`<rect x="${x(a)-2}" y="${34+j*86}" width="${x(b)-x(a)+5}" height="70" rx="4" fill="#ff8c63" opacity=".22"/>`).join('')).join('')}${traces}</g>
 <path id="cursor19" stroke="#fff7dd" stroke-width="1.6" d="M0 30V281"/>`;
 const clip=plot.querySelector('#played19'),cursor=plot.querySelector('#cursor19');
 function paint(){
  clip.setAttribute('width',x(t)+1);cursor.setAttribute('transform','translate('+x(t)+' 0)');
  slider.value=Math.round(t);pct.textContent=slider.value+'%';
 }
 function pause(){cancelAnimationFrame(frame);frame=0;play.textContent=t>=100?'Replay':t===0?'Play':'Resume'}
 function step(now){
  if(!plot.isConnected||!panel.open||document.hidden||reduced()){pause();return}
  t=Math.min(100,t+Math.min(100,now-last)/85);last=now;paint();
  if(t<100)frame=requestAnimationFrame(step);else pause()
 }
 function select(j){
  selected=j;tabs.forEach((b,k)=>{b.setAttribute('aria-pressed',j===k);plot.querySelector('#band'+k).setAttribute('opacity',j===k?'.13':'.035')});
  const length=events[j].reduce((n,[a,b])=>n+b-a+1,0);
  read.innerHTML='<b>'+['Baseline','Brief divergence','Persistent divergence'][selected]+'</b><p>'+['Both traces follow the same pattern during steady operation. The gap represents unavailable samples.','The signals separate briefly, then converge. An engineer can inspect nearby readings for noise or a transient change.','The separation persists until the shutdown window. This run warrants closer review even if each signal remains within its own limits.'][j]+'</p><strong>Full run · '+length+' flagged samples</strong>'
 }
 tabs.forEach((b,j)=>b.onclick=()=>select(j));
 slider.oninput=()=>{t=+slider.value;pause();if(reduced())play.textContent='Step';paint()};
 play.onclick=()=>{if(frame){pause();return}if(reduced()){t=t>=100?0:Math.min(100,t+10);paint();return}if(t>=100)t=0;last=performance.now();play.textContent='Pause';frame=requestAnimationFrame(step)};
 select(2);paint();if(reduced())play.textContent='Step';else play.click()
}

