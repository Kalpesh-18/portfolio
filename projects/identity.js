views.case6=[projects[6][0],`<div class="stage loanStage vcStage" style="--glow:#295652">
<span class="stamp">EXHIBIT &nbsp; ${exhibitNumber(6)} · SIMULATION</span>
<div id="vc"><div class="tabs" id="vcTabs"><button>Journey</button><button>Storage</button><button>Verify</button></div>
<div id="vcOptions" class="tabs"></div><div id="vcOut"></div>
<div class="flex"><button id="vcBack">← Back</button><button id="vcNext"></button></div>
</div></div>
<div class="story agentStory"><small>Published research · College of Engineering Pune</small><h2 id="title">Student Identity Verification</h2>
<p>How can an employer check a student’s credentials without putting personal details on a public ledger? I coauthored a study in which we built a mobile wallet and two web interfaces to explore that question.</p>
${tags(6)}
<h3>Who controls the credential?</h3>
<p>The university checks its records, signs the credential and records issuance through a Solana smart contract. The student scans a QR code to save the signed credential in a React Native wallet built with Expo.</p>
<p>When an employer requests proof, the student scans a second QR code, chooses a credential and approves sharing. The verifier uses the credential’s decentralized identifier (DID) to check the Solana entry and verifies the issuer’s signature.</p>
<div class="evidence17"><b>What the student chooses</b><p>The student controls which credential to share. Hiding individual fields within it and supporting other identity systems were future research directions.</p></div>
<details class="engineering"><summary>Architecture and performance</summary><p>We used React for the issuer and verifier interfaces and deployed a Solana program for credential entries. The design included a Node.js server for wallet requests.</p><p>We chose Solana for its throughput and low transaction fees. The chapter compares network figures. It does not report how many complete student verifications the app handled per second.</p></details>
<h3>Read the research</h3>${paper}
<p class="note">Figures 78.2 and 78.3 inform the walkthrough. All records and checks here are simulated locally. Revocation is a hypothetical extension.</p>${links(6)}</div>`];
function mountIdentity(){
 const root=$('#vc'),tabs=[...root.querySelectorAll('#vcTabs button')],out=$('#vcOut'),opts=$('#vcOptions'),back=$('#vcBack'),next=$('#vcNext');
 const cream='#ffda98',mint='#96e4cc',red='#ffac96',ink='#103337';
 const flow=[
 ['Record issuance','The university confirms Mira’s enrollment and signs the credential. It records issuance on Solana without publishing her personal details.','Scan issuer QR'],
 ['Save to wallet','Mira scans the university’s QR code. Her phone stores the signed credential with her name and enrollment status.','Request proof'],
 ['Ask for proof','An employer displays a QR code. Mira scans it and chooses her enrollment credential. The employer has received no personal data yet.','Approve & share'],
 ['Share with consent','Mira approves the request. The signed credential goes directly from her wallet to the employer.','Check issuance'],
 ['Verify the claim','The employer looks up the issuance entry using the credential ID and checks the university’s signature against the shared claim.','Test a credential']
 ];
 const nodes=[
 [69,53,'University','M-25 -8L0 -22 25 -8ZM-24 16H24M-28 21H28M-18 -3V11M-6 -3V11M6 -3V11M18 -3V11'],
 [351,53,'Wallet','M-23 -10V-14Q-23 -19 -16 -19H14V-11M-23 -10H21V19H-23ZM22 -2H6V10H22M12 4H13'],
 [69,265,'Solana','M-24 -10L0 -22 24 -10 0 2ZM-24 0L0 12 24 0M-24 10L0 22 24 10'],
 [351,265,'Employer','M-22 20V-19H8V20M8 -7H22V20M-27 20H27M-14 -10H-11M-4 -10H-1M-14 0H-11M-4 0H-1M-10 19V10H-4V19']
 ];
 const edges=[
 [0,2,'M69 116V218',69,163,'Record',108],
 [0,1,'M116 53H304',210,53,'Issue',94],
 [3,1,'M304 224V117',304,149,'Ask',76],
 [1,3,'M377 117V224',377,188,'Share',84],
 [3,2,'M304 265H116',210,265,'Look up',112]
 ];
 const rows=[
 ['Name','Mira Shah','The university knows Mira’s name and her wallet holds a signed copy. Her name stays off the ledger.'],
 ['Enrollment','Enrolled','The university verifies enrollment against its own records before it signs. The wallet stores the claim.'],
 ['Signed copy','Wallet credential','The student holds the signed credential and chooses when to present it. The employer receives a copy only after consent.'],
 ['Issuance','Transaction entry','Solana records issuance. The entry lets the employer check the record without publishing the student’s personal details.']
 ];
 let mode=0,n=0;
 function map(){
 return `<svg viewBox="0 0 420 326" role="group" aria-label="Credential journey. Choose a numbered arrow to explore each transfer.">
 <defs>${[cream,'#9abfb9'].map((c,i)=>`<marker id="arr24${i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`).join('')}</defs>
 ${nodes.map(([x,y,name,path],i)=>`<g transform="translate(${x} ${y})"><circle r="38" fill="#102f33" stroke="${edges[n].slice(0,2).includes(i)?cream:'#639a92'}" stroke-width="2"/><path d="${path}" stroke="${i===2?cream:mint}" stroke-width="3" stroke-linejoin="round" fill="none"/><text y="60">${name}</text></g>`).join('')}
 ${edges.map(([a,b,path,x,y,label,w],i)=>`<g class="flowEdge24" role="button" tabindex="0" aria-pressed="${i===n}" aria-label="${i+1}. ${nodes[a][2]} to ${nodes[b][2]}, ${label}"><path d="${path}" fill="none" stroke="${i===n?cream:'#9abfb9'}" stroke-width="2.6" marker-end="url(#arr24${i===n?0:1})"/>${i===n?`<path class="trace" d="${path}" stroke="#326254" stroke-width="3" fill="none"/>`:''}<rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="16" fill="${i===n?cream:ink}" stroke="#9abfb9"/><text x="${x}" y="${y+6}" style="fill:${i===n?ink:'#fff3df'}">${i+1} ${label}</text></g>`).join('')}</svg>`
 }
 function storage(){
 return '<div class="vcGrid"><strong>Before sharing</strong><strong>Issuer</strong><strong>Wallet</strong><strong>Solana</strong>'+rows.map(([name],j)=>`<button aria-pressed="${n===j}">${name}</button>`+[[1,1,0],[1,1,0],[0,1,0],[0,0,1]][j].map(v=>`<${v?'b':'i'} class="${n===j?'active':''}" aria-label="${v?'Stored':'Absent'}">${v?'✓':'–'}</${v?'b':'i'}>`).join('')).join('')+'</div><div class="hint24">Select a row to explore where the data lives.</div>'
 }
 function verify(){
 const tone=n?red:mint;
 return `<svg viewBox="0 0 420 274" role="img" aria-label="Issued claim compared with presentation, signature check, issuance lookup and decision">
 <path d="M100 68V97H320V68M210 97V117M210 173V214" fill="none" stroke="#90bdb6" stroke-width="2"/>
 ${['Signed claim','Shared claim'].map((t,i)=>`<rect x="${i*220+4}" y="4" width="192" height="64" rx="12" fill="${i&&n===1?red:'#ffebc7'}"/><text x="${100+i*220}" y="28" style="fill:#355453;font-size:16px">${t}</text><text x="${100+i*220}" y="53" style="fill:${ink};font-size:21px">${i&&n===1?'Graduated':'Enrolled'}</text>`).join('')}
 ${[['Solana entry','✓ Found',mint],['Signature',n===1?'× Mismatch':'✓ Matches',n===1?red:mint],['Status*',n===2?'× Revoked':'— Unused',n===2?red:'#c1d5d2']].map(([t,v,c],i)=>`<rect x="${i*140+3}" y="113" width="134" height="66" rx="12" fill="${ink}" stroke="${c}"/><text x="${i*140+70}" y="139">${t}</text><text x="${i*140+70}" y="164" style="fill:${c}">${v}</text>`).join('')}
 <path d="M70 179V195H350V179M204 205L210 213L216 205" fill="none" stroke="#90bdb6" stroke-width="2"/><rect x="84" y="216" width="252" height="48" rx="24" fill="${tone}"/><text x="210" y="247" style="fill:${ink};font-size:21px">${n?'× Rejected':'✓ Accepted'}</text></svg><div class="hint24">* Revocation is a hypothetical extra check.</div>`
 }
 function draw(focus=false){
 const [title,why,action]=mode===0?flow[n]:mode===1?rows[n]:[
 ['The claim matches','The employer finds the entry and verifies the signature on the original enrollment claim.'],
 ['One word changed','Someone replaced “Enrolled” with “Graduated.” The entry still exists, but the signature no longer matches the shared text.'],
 ['A valid signature can outlast permission','Imagine the university withdraws a credential. An extra status check could flag it even though the signature still matches. The paper does not describe this check.']][n];
 out.innerHTML=(mode===0?map():mode===1?storage():verify())+`<div aria-live="polite"><h3>${mode===0?(n+1)+' of 5 · ':mode===1?'':''}${title}</h3><div>${mode===1?rows[n][2]:why}</div></div>`;
 const picks=out.querySelectorAll('.flowEdge24,.vcGrid button');
 picks.forEach((b,i)=>{b.onclick=()=>{n=i;draw(true)};if(!mode)b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();n=i;draw(true)}}});
 if(focus)picks[n]?.focus({preventScroll:true});
 [...opts.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
 back.disabled=!mode&&!n;next.textContent=mode===0?action:mode===1?['Inspect enrollment','Inspect signed copy','Inspect issuance','Test a credential'][n]:['Try alteration','Try revocation','Replay journey'][n]
 }
 function select(m,i=0){
 mode=m;n=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===mode));
 opts.hidden=m!==2;opts.replaceChildren();
 if(m===2)['Valid','Altered','Revoked'].forEach((t,j)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{n=j;draw()};opts.append(b)});
 draw()
 }
 let origin=0;
 tabs.forEach((b,i)=>b.onclick=()=>{origin=0;select(i)});
 back.onclick=()=>{if(n){n--;draw()}else if(mode===2)select(origin,origin?3:4);else select(0,4)};
 next.onclick=()=>{if(n<[4,3,2][mode]){n++;draw()}else if(mode===2)select(0);else{origin=mode;select(2)}};
 select(0)
}
