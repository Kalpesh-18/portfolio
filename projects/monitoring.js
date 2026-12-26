views.case7=[projects[7][0],`<div class="stage loanStage rigStage" style="--glow:#23575a">
<span class="stamp">EXHIBIT &nbsp; ${exhibitNumber(7)} · SYNTHETIC RUN</span>
<div id="rig"><div id="phase26" class="rigOptions"><button aria-pressed="true">1 · Sensor alerts</button><button aria-pressed="false">2 · Electric drive</button></div>
<div id="batch26"><div class="driveLabel">Simulated telemetry · batch rules</div>
<svg viewBox="0 0 420 135" role="img" aria-label="Illustrated actuator, pump and generator with simulated sensor values">
<g stroke="#83c9bd" fill="none" stroke-width="2" stroke-linejoin="round">
<path d="M9 88H411M28 87L47 10H84L103 87M39 43L96 65M94 43L35 65M65 87V24Q65 4 85 4Q112 4 112 39V77H152"/>
<rect x="46" y="26" width="38" height="43" rx="5" fill="#143338"/>
<g id="rigChain" stroke="#ffd28b" stroke-width="6" stroke-dasharray="6 4"><path d="M55 31V65M75 31V65"/></g>
<path d="M138 70H275V79H138ZM152 69V43H181V69M221 69V35H259V69M231 40V61M239 40V61M247 40V61M202 35V19H265V31"/>
<circle cx="201" cy="51" r="19" fill="#113036" id="rigPump"/>
<path id="rigWheel" stroke="#ffda98" stroke-width="4" d="M201 36V66M186 51H216"/>
<path d="M296 84V33H395V84ZM307 33V19H318V33M306 45H336M306 54H336M306 63H336M306 72H336M288 86H403"/>
<circle cx="365" cy="59" r="18"/>
<path id="rigFan" stroke="#ffda98" stroke-width="5" d="M365 44V74M350 59H380M354 48L376 70M354 70L376 48"/>
<g fill="#0d2327"><circle cx="161" cy="79" r="9"/><circle cx="244" cy="79" r="9"/><circle cx="265" cy="79" r="9"/></g></g>
<g text-anchor="middle"><text x="65" y="106">Actuator</text><text x="204" y="106">Pump</text><text x="348" y="106">Generator</text>
<g fill="#ffda98" font-weight="bold"><text id="rigDepth" x="65" y="128"/><text id="rigPressure" x="204" y="128"/><text id="rigPower" x="348" y="128"/></g></g></svg>
<div class="rigTools"><button id="rigPlay">▶ Play</button><input id="rigTime" type="range" min="0" max="20" value="12" aria-label="Minute in the simulated run"><output for="rigTime" id="rigClock"></output></div>
<div class="rigOptions"><button data-rig="1">Startup</button><button data-rig="7">Steady</button><button data-rig="12">Alert</button><button data-rig="18">Recovery</button></div>
<div id="rigCharts"></div><div id="rigStatus" role="status"></div></div><div id="driveLab" hidden>
<div class="driveLabel">Illustrative runs · analytical prototype</div>
<svg viewBox="0 0 420 102" aria-label="Electric motor coupled to a pump" role="img">
<g stroke="#9ad9cc" stroke-width="2.6" fill="none" stroke-linejoin="round">
<path d="M15 88H405M67 76V87H166V73M52 21H166Q181 21 181 40V60Q181 77 166 77H52M106 21V9H143V21M182 44H265V54H182M220 38H233V61H220Z"/>
<circle cx="55" cy="49" r="34" fill="#13383a"/>
<g class="rotor26" stroke="#ffda98" stroke-width="6"><path d="M55 25V73M31 49H79M38 32L72 66M38 66L72 32"/><circle cx="55" cy="49" r="7" fill="#143438"/></g>
<path d="M99 31H165M99 43H165M99 55H165M99 67H165M291 19V8H384V25H328Q353 56 323 77H278Q251 55 277 25Z M282 77V87H321V77M383 4V29"/>
<circle cx="301" cy="49" r="18"/><path stroke="#ffda98" d="M291 49H314M305 40L314 49L305 58M343 16H371M365 11L371 16L365 21"/></g></svg>
<div id="driveReadings"></div>
<div class="rigOptions" id="driveRuns"><button>Run 1</button><button>Run 2</button><button>Run 3</button></div>
<div class="rigTools"><label for="driveAmps">Drive current</label><input type="range" min="0" max="6" value="4" id="driveAmps"><output for="driveAmps" id="ampValue"></output></div>
<div id="drivePlot"></div><div id="driveResult" role="status"></div>
</div>

</div></div>
<div class="story agentStory"><small>Time series · Industrial systems</small><h2 id="title">Industrial Monitoring</h2><div class="context27">Adapted from professional work. The demo uses fictional data and simplified workflows.</div>
<p>A pressure spike during startup can look like a fault. I built a batch workflow that checks what the equipment was doing before grouping abnormal readings into events for engineers to investigate.</p>
${tags(7)}
<h3>Phase 1 · Sensor alerts</h3>
<p>Compare Startup with Alert. Both cross the example limit, but only one happens during steady pumping. Drag the timeline to see the actuator, pump and generator readings change together.</p>
<div class="evidence17"><b>From irregular readings to reviewable events</b><p>Channels arrive at different times. I cleaned and typed the readings, aligned timestamps and carried previous values forward where samples were missing. I used operating states to compare similar periods and grouped repeated deviations into events.</p></div>
<h3>What ran in production</h3>
<p>I automated a batch process that checks new sensor data against engineering limits and stores severity-tagged events. Reviewers can trace each event back to the relevant time window.</p>
<details class="engineering"><summary>How I evaluated the checks</summary><p>I compared flagged periods with historical plots and reviewed the limits with domain experts. In separate classification experiments, I grouped validation data by equipment to reduce overlap between training and evaluation.</p></details>
<h3>Phase 2 · Electrical Drive Health</h3>
<p>Would a change in pressure still stand out after accounting for pump load? In the next iteration, I used drive current as a proxy for load and fitted a regression to estimate discharge pressure. I also examined RPM, discharge rate, suction pressure and operating transitions.</p>
<div class="evidence17"><b>Try the electric drive</b><p>Hold current at 100 A and switch from Run 1 to Run 3. The predicted pressure stays at 60 bar while measured pressure drops from 61 to 50 bar. The residual, measured minus predicted, moves from +1 to −10 bar.</p></div>
<p>I tested rolling pressure features and statistical anomaly detection to find departures worth investigating. Changes in operating conditions can also shift residuals, so this prototype does not diagnose faults.</p>
<details class="engineering"><summary>How the regression was evaluated</summary><p>I evaluated pressure predictions on held-out rows and compared errors across regression methods. A row-level split can include similar readings from the same run on both sides. Establishing reliability on new runs would require independent run-level tests and confirmed outcomes.</details>
<p class="note">Both demos use synthetic readings. The regression line, units, motor animation and three-run progression are illustrative. The second phase was an analytical prototype.</p>
${links(7)}</div>`];
function mountRig(){
 const el=$('#rig'),slider=$('#rigTime'),play=$('#rigPlay'),buttons=[...el.querySelectorAll('[data-rig]')];
 const rate=[0,24,33,38,42,48,50,54,48,52,55,58,60,58,56,54,49,46,43,40,36],
 pressure=[0,92,61,50,54,59,65,66,60,66,75,84,93,95,86,74,63,58,56,51,49];
 const limit=80,flag=i=>i>=3&&pressure[i]>limit;
 const x=i=>35+i*18.2,y=v=>126-v*.97;
 const mint='#86e1c9',gold='#ffda98',red='#ff9a81';
 let timer;
 function stop(){clearInterval(timer);timer=null;play.textContent=+slider.value===20?'↻ Replay':'▶ Play'}
 function draw(i){
 slider.value=i;
 const p=pressure[i],r=rate[i],alert=flag(i),tone=alert?red:gold;
 let start=i;while(start>0&&flag(start-1))start--;
 $('#rigDepth').textContent=(450+i*6)+' m';$('#rigPressure').textContent=p+' bar';$('#rigPressure').setAttribute('fill',tone);$('#rigPower').textContent=(80+3*r)+' kW';
 $('#rigChain').setAttribute('stroke-dashoffset',i*3);
 $('#rigWheel').setAttribute('transform','rotate('+i*31+' 201 51)');$('#rigFan').setAttribute('transform','rotate('+i*22+' 365 59)');
 $('#rigPump').setAttribute('stroke',tone);$('#rigPump').setAttribute('class',alert?'flicker':'');
 $('#rigClock').textContent=i+' min';
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===(i<3?0:i<11?1:i<15?2:3)));
 const line=(a,b,c,d,col,dash='')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${col}" stroke-width="2" stroke-dasharray="${dash}"/>`;
 const dot=(a,b,col,size=5)=>`<circle cx="${a}" cy="${b}" r="${size}" fill="${col}"/>`;
 $('#rigCharts').innerHTML=`<svg viewBox="0 0 420 168" role="img" aria-label="Pump discharge pressure over time. Selected minute ${i}, measured ${p} bar">
 <g id="rigTimeline"><text x="5" y="20">Discharge pressure · bar</text><text x="402" y="20" fill="${red}" text-anchor="end">Limit 80</text>
 <rect x="35" y="28" width="46" height="98" fill="#ddd" opacity=".12"/><rect x="${x(10.5)}" y="28" width="72.8" height="98" fill="${red}" opacity=".17"/>
 ${line(35,126,399,126,'#598280')}${line(35,y(limit),399,y(limit),red,'5 4')}
 <polyline points="${pressure.map((v,j)=>x(j)+','+y(v)).join(' ')}" fill="none" stroke="${mint}" stroke-width="3"/>
 ${line(x(i),28,x(i),126,gold)}${dot(x(i),y(p),tone,6)}
 <text x="25" y="51" text-anchor="end">80</text><text x="25" y="130" text-anchor="end">0</text>
 ${[0,5,10,15,20].map(t=>`<text x="${x(t)}" y="145" text-anchor="middle">${t}</text>`).join('')}<text x="217" y="164" text-anchor="middle">Run time · min</text><rect width="420" height="165" fill="transparent"/></g>
</svg><div class="rigKey"><span style="color:${mint}">● Measured</span> &nbsp; <span style="color:${gold}">│ Selected minute</span> &nbsp; <span style="color:${red}">▧ Alert window</span></div>`;
 $('#rigTimeline').onclick=e=>{const b=e.currentTarget.getBoundingClientRect();draw(Math.max(0,Math.min(20,Math.round(((e.clientX-b.left)*420/b.width-35)/18.2))));stop()};
 const status=i<3?'Startup excluded':alert?'High pressure · '+(i===start?'first reading':(i-start+1)+' consecutive readings')+'':i>=15?'Recovered · one event at 11–14 min':'Within limit';
 $('#rigStatus').innerHTML='<b>'+status+'</b><br>'+(i<3?'The example rule waits for steady pumping. The spike is excluded.':'Pump rate '+r+' L/min · '+p+' bar. '+(alert?'Consecutive crossings form one event for review.':'Pressure is below the illustrative 80 bar limit.')); 
 }
 slider.oninput=()=>{stop();draw(+slider.value)};
 buttons.forEach(b=>b.onclick=()=>{draw(+b.dataset.rig);stop()});
 play.onclick=()=>{if(timer)return stop();if(+slider.value===20)draw(0);play.textContent='Ⅱ Pause';timer=setInterval(()=>{if(!el.isConnected||!panel.open||document.hidden)return stop();draw(+slider.value+1);if(+slider.value===20)stop()},780)};
 const modes=[...el.querySelectorAll('#phase26 button')],runs=[...el.querySelectorAll('#driveRuns button')],amps=$('#driveAmps');
 // Fictional, current-matched samples. RPM is displayed only for context.
 const currents=[60,70,80,90,100,110,120],prediction=amps=>10+amps*.5;
 const samples=[[39,46,50,54,61,65,69],[38,43,46,52,55,61,67],[35,39,43,46,50,54,58]];
 let run=2;
 function compare(){
 const j=+amps.value,a=currents[j],rpm=840+j*100+run*15,expected=prediction(a),actual=samples[run][j],delta=actual-expected;
 const signed=v=>v>0?'+'+v:String(v).replace('-','−');
 const cx=k=>42+58*k,cy=v=>152-(v-30)*2.5;
 const points=values=>values.map((v,k)=>cx(k)+','+cy(v)).join(' ');
 const guide=(x,y,u,v)=>`<path d="M${x} ${y}L${u} ${v}" stroke="#80baba" opacity=".4"/>`;
 runs.forEach((b,k)=>b.setAttribute('aria-pressed',k===run));
 amps.setAttribute('aria-valuetext',a+' amperes');$('#ampValue').textContent=a+' A';
 $('#driveReadings').innerHTML=`<span>Speed<b>${rpm} rpm</b></span><span>Predicted<b style="color:${gold}">${expected} bar</b></span><span>Measured<b style="color:${mint}">${actual} bar</b></span>`;
 el.style.setProperty('--period26',(1120/rpm)+'s');
 $('#drivePlot').innerHTML=`<svg viewBox="0 0 420 324" role="img" aria-label="Run ${run+1}. Pressure predicted from current versus measured pressure. Residuals at ${a} amps across three runs are ${samples.map(s=>s[j]-expected).join(', ')} bar.">
 <text x="7" y="19">Pressure · bar</text><text x="173" y="19" fill="${gold}">– – Predicted</text><text x="293" y="19" fill="${mint}">● Measured</text>
 ${[30,50,70].map(v=>guide(42,cy(v),390,cy(v))+`<text x="30" y="${cy(v)+5}" text-anchor="end">${v}</text>`).join('')}
 ${guide(cx(j),34,cx(j),152)}
 <polyline points="${points(currents.map(prediction))}" stroke="${gold}" stroke-width="3" stroke-dasharray="7 5" fill="none"/>
 <polyline points="${points(samples[run])}" stroke="${mint}" stroke-width="3" fill="none"/>
 ${currents.map((v,k)=>`<circle cx="${cx(k)}" cy="${cy(samples[run][k])}" r="${k===j?6:3}" fill="${mint}"/><text x="${cx(k)}" y="173" text-anchor="middle">${v}</text>`).join('')}
 <path d="M${cx(j)} ${cy(expected)}V${cy(actual)}" stroke="#fff" stroke-width="2"/>
 <circle cx="${cx(j)}" cy="${cy(expected)}" r="6" fill="none" stroke="${gold}" stroke-width="3"/>
 <text x="210" y="193" text-anchor="middle">Drive current · A</text>
 <text x="7" y="219">Residuals at ${a} A · bar</text>
 ${samples.map((s,k)=>{const d=s[j]-expected,y=242+30*k;return `<g fill="${run===k?gold:'#cae4da'}"><text x="8" y="${y+5}">Run ${k+1}</text><rect x="${310+Math.min(0,d)*18}" y="${y-7}" width="${Math.abs(d)*18}" height="14" rx="4"/><text x="396" y="${y+5}" text-anchor="end">${signed(d)}</text></g>`}).join('')}
 <path d="M310 226V316" stroke="#c4e2da"/><text x="310" y="219" text-anchor="middle">0</text></svg>`;
 $('#driveResult').innerHTML=`<b>Run ${run+1} · ${actual} − ${expected} = ${signed(delta)} bar</b><br>Compare runs at the same current. A widening gap warrants investigation, but it cannot identify a failure on its own.`
 }
 modes.forEach((b,k)=>b.onclick=()=>{
 stop();modes.forEach((v,h)=>v.setAttribute('aria-pressed',h===k));$('#batch26').hidden=!!k;$('#driveLab').hidden=!k;el.scrollTop=0;if(k)compare()
 });
 runs.forEach((b,k)=>b.onclick=()=>{run=k;compare()});amps.oninput=compare;
 draw(+slider.value)
}

