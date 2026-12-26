views.case5=[projects[5][0],`<div class="stage loanStage" style="--glow:#234e57">
<span class="stamp">EXHIBIT &nbsp; ${exhibitNumber(5)} · ILLUSTRATIVE DATA</span>
<div id="loanDemo">
<div class="tabs" id="loanTabs"><button>Compare</button><button>Stacking</button><button>ROC curve</button></div>
<div id="loanGraph"></div>
<div id="loanInputs"></div>
<p id="loanText" aria-live="polite"></p>
</div></div>
<div class="story agentStory"><small>Applied ML · Kaggle Playground Series</small><h2 id="title">Loan Repayment</h2>
<p>Can a combination of models rank repaid loans more reliably than a single boosted tree model? I explored that question in <a href="https://www.kaggle.com/competitions/playground-series-s5e11" target="_blank" rel="noopener">Predicting Loan Payback ↗</a>, a binary classification competition scored by ROC AUC.</p>
${tags(5)}
<h3>What changed across experiments?</h3>
<p>I started with a stratified logistic regression baseline and tried ordinal encoding, feature hashing and feature selection. I compared XGBoost, LightGBM and CatBoost, used Optuna for hyperparameter tuning and submitted a stacked ensemble.</p>
<div class="evidence17"><b>LightGBM vs. stacking</b><p>The stack edged ahead of one LightGBM submission on the public split. Their order reversed on the private split.</p></div>
<h3>Explore the trade-offs</h3>
<p>Compare model outputs on the same fictional record. Switch to Stacking to trace three estimates through a second model. In ROC curve, move the cutoff to see which outcomes change while the ranking stays fixed.</p>
<p class="note">The interactive examples use twelve fictional records and a demonstration combiner. The displayed predictions, coefficients and curves are illustrative. They do not reproduce competition results.</p>
<details class="engineering"><summary>What was in the dataset?</summary><p>The target was the probability that a loan was paid back. Numeric inputs included annual income, debt-to-income ratio, credit score, loan amount and interest rate. Categorical fields covered employment, education, loan purpose, grade and subgrade, gender and marital status.</p></details>
${links(5)}</div>`];
function mountLoans(){
 const graph=$('#loanGraph'),inputs=$('#loanInputs'),note=$('#loanText'),tabs=[...document.querySelectorAll('#loanTabs button')];
 const names=['Logistic regression','XGBoost','LightGBM','CatBoost','Stack'];
 const actual=[1,0,1,1,0,0,1,0,1,0,0,1];
 const scores=[[68,43,59,79,55,36,47,73,82,22,34,57],[86,32,64,91,52,14,43,69,83,31,26,72],[78,28,57,94,39,22,61,70,88,35,11,73],[82,42,76,89,58,19,54,51,92,26,17,63]];
 const combine=i=>Math.round(100/(1+Math.exp(-(-3+1.6*scores[1][i]/100+2.2*scores[2][i]/100+2*scores[3][i]/100))));
 scores.push(actual.map((_,i)=>combine(i)));
 let row=2,mode=0,model=4,cut=50;
 function roc(a,t){
  let tp=0,fp=0;a.forEach((s,i)=>{if(s>=t)actual[i]?tp++:fp++});return [fp,tp]
 }
 function paint(){
  const values=scores.map(a=>a[row]);
  if(mode===0){
   graph.innerHTML=names.map((n,i)=>'<div class="loanRow">'+n+'<b>'+values[i]+'%</b><i style="--width:'+values[i]+'%;--tone:'+(i===4?'#ffd28b':'#8adccc')+'"></i></div>').join('');
   note.textContent='Observed outcome · '+(actual[row]?'Repaid':'Unpaid')+'. These are repayment estimates for one example. Use the ROC curve to compare ranking across examples.';
  }else if(mode===1){
   graph.innerHTML=`<svg role="img" aria-label="Three illustrative tree predictions feed a logistic combiner" viewBox="0 0 450 276">
   ${[1,2,3].map((j,i)=>`<path class="signal17" d="M${77+148*i} 73 Q${77+148*i} 110 225 135" fill="none" stroke="#99ddcc" stroke-width="3"/>
   <rect x="${9+148*i}" y="9" width="136" height="65" rx="12" fill="#143336" stroke="#94dacc"/>
   <text x="${77+148*i}" y="34">${names[j]}</text><text x="${77+148*i}" y="59">${values[j]}%</text>`).join('')}
   <rect x="108" y="129" width="234" height="49" rx="24" fill="#163133" stroke="#ffce82"/><text x="225" y="159">Logistic combiner</text>
   <path d="M225 178V218" stroke="#ffce82" stroke-width="3" class="signal17"/>
   <rect x="125" y="213" width="200" height="52" fill="#ffda98" rx="26"/><text x="225" y="245" fill="#123837">Repayment · ${values[4]}%</text></svg>`;
   note.textContent='Example only · A second model turns the three estimates into one probability. Change the record to follow a different set of predictions.';
  }else{
   const a=scores[model],thresholds=[101,...new Set([...a].sort((x,y)=>y-x))],point=([fp,tp])=>(62+fp*54)+','+(246-tp*36);
   const [fp,tp]=roc(a,cut);
   graph.innerHTML=`<svg viewBox="0 0 450 305" role="img" aria-label="ROC for ${names[model]}. ${tp} true positives and ${fp} false positives.">
   <text x="64" y="20" style="text-anchor:start">True positive rate</text>
   ${[0,3,6].map(k=>`<path d="M62 ${246-k*36}H386 M${62+k*54} 30V246" stroke="#ffffff46"/><text x="34" y="${251-k*36}">${k/6}</text><text x="${62+k*54}" y="267">${k/6}</text>`).join('')}
   <path d="M62 246L386 30" stroke="#ffffff77" stroke-dasharray="5 6"/>
   <polyline points="${thresholds.map(t=>point(roc(a,t))).join(' ')}" fill="none" stroke="#89e2cc" stroke-width="4"/>
   <circle cx="${62+fp*54}" cy="${246-tp*36}" r="8" stroke="#18363a" stroke-width="2" fill="#ffd288"/>
   <text x="224" y="297">False positive rate</text></svg>`;
   $('#cutLabel').textContent=cut+'%';
   note.textContent=tp+' of 6 repaid loans correctly identified · '+fp+' of 6 unpaid loans incorrectly marked as repaid.';
  }
 }
 function open(n){
  mode=n;tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
  if(n===2){
   inputs.innerHTML='<label for="loanModel">Model</label><select id="loanModel">'+names.map((name,i)=>'<option '+(model===i?'selected':'')+'>'+name+'</option>').join('')+'</select><label for="loanCut">Threshold <output id="cutLabel"></output></label><input id="loanCut" type="range" min="0" max="100" value="'+cut+'">';
   $('#loanModel').onchange=e=>{model=e.target.selectedIndex;paint()};$('#loanCut').oninput=e=>{cut=+e.target.value;paint()};
  }else{
   inputs.innerHTML='<label for="loanRow">Sample</label><select id="loanRow">'+actual.map((v,i)=>'<option '+(i===row?'selected':'')+'>Record '+(i+1)+' · '+(v?'Repaid':'Unpaid')+'</option>').join('')+'</select>';
   $('#loanRow').onchange=e=>{row=e.target.selectedIndex;paint()};
  }
  paint()
 }
 tabs.forEach((b,i)=>b.onclick=()=>open(i));open(0)
}

