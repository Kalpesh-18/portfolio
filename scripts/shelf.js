(()=>{
const leet='https://leetcode.com/u/kalpesh-ahire18/',git='https://github.com/Kalpesh-18',blog='https://supernova.hashnode.dev/';
const external=(href,name)=>`<a target="_blank" rel="noopener noreferrer" href="${href}">${name} ↗</a>`;
const faces=[
'<path d="M40 8 16 32Q10 39 17 46L27 55Q35 61 43 52L48 47" fill="none" stroke="#ffa929" stroke-width="7" stroke-linecap="round"/><path d="M17 46Q10 39 16 32L27 21Q34 14 42 21L48 27" fill="none" stroke="#203346" stroke-width="7" stroke-linecap="round"/><path d="M30 38H56" stroke="#708397" stroke-width="7" stroke-linecap="round"/>',
'<path fill="#fff4dc" d="M32 5a27 27 0 0 0-9 52c1 .4 2 0 2-1v-5c-8 2-10-4-10-4-1-3-4-4-4-4-2-2 3-2 5 1 3 5 7 4 9 3 .2-2 1-3 2-4-8-1-15-4-15-15 0-3 1-6 4-9-1-3-1-6 0-9 4 0 8 2 11 4 4-1 8-1 12 0 3-2 7-4 10-4 1 3 1 6 0 9 2 3 3 6 3 9 0 11-7 14-15 15 2 1 3 4 3 7v6c0 1 1 1 2 1A27 27 0 0 0 32 5Z"/>',
'<path fill="white" fill-rule="evenodd" d="M23 8Q32-1 41 8L56 23Q65 32 56 41L41 56Q32 65 23 56L8 41Q-1 32 8 23ZM32 22a10 10 0 1 0 0 20 10 10 0 0 0 0-20"/>'
];
function coin(i){return `<span class="coin c${i}" aria-hidden="true"><svg viewBox="0 0 64 64">${faces[i]}</svg></span>`}
const {solved,skills,github,contributions,articles}=profileData;
const counts=solved?.value||[183,132,28],total=counts.reduce((a,b)=>a+b,0);
const [repos,followers,following]=github?.value||[34,2,1];
const topics=skills?.value.topics||[['Arrays',170],['Strings',78],['Hash tables',74],['Dynamic programming',61],['Math',50],['Sorting',49],['Trees',48],['Divide & conquer',12],['Backtracking',11]];
const langs=skills?.value.langs||[['C++',304],['Python 3',34],['Oracle',5]];
const badges=skills?.value.badges||['100 Days 2022','Binary Search I'];
const stamp=entry=>entry?'Updated '+safeText(entry.date):'Saved snapshot';
const items=[['practice','LeetCode',total+' solved'],['codebook','GitHub',repos+' repos'],['writing','Hashnode',(articles?.value.length||2)+' articles']];
$('#shelf').innerHTML=items.map(([view,label,val],i)=>`<button data-view="${view}" aria-haspopup="dialog">${coin(i)}<strong>${label}</strong><span class="tally">${val}</span></button>`).join('');
const frame=(i,body,link)=>`<div class="ledger"><div class="folio">${coin(i)}${link}</div>${body}</div>`;
const bars=(pairs,max,approx='')=>pairs.map(([key,n],i)=>`<div class="scale s${i}"><span>${safeText(key)}</span><i><b style="width:${100*n/max}%"></b></i><strong>${approx}${n}</strong></div>`).join('');
views.practice=['LeetCode',frame(0,`<div class="lcTotal"><div class="dial32" style="background:radial-gradient(closest-side,#162f42 85%,transparent 86%),conic-gradient(#7edbc0 ${100*counts[0]/total}%,#ffca72 0 ${100*(counts[0]+counts[1])/total}%,#f79788 0)"><b>${total}</b>solved</div><div>${bars(['Easy','Medium','Hard'].map((t,i)=>[t,counts[i]]),Math.max(...counts),solved?'':'≈')}</div></div>
<p class="source32">${stamp(solved)}</p>
<small>Problems by topic</small><div class="chips32">${topics.map(([t,n])=>`<span>${safeText(t)} <b>${n}</b></span>`).join('')}</div>
<small>Languages</small>${bars(langs,Math.max(...langs.map(p=>p[1])))}
${badges.length?'<small>Badges</small><div class="chips32">'+badges.map(t=>'<span>✦ '+safeText(t)+'</span>').join('')+'</div>':''}
<p class="source32">${stamp(skills)} · Topic counts overlap.</p>`,external(leet,'kalpesh-ahire18'))];
const [activity,streak,from,to]=contributions?.value||[272,7];
const gitCards=(repos,followers,following)=>[[repos,'Public repos'],[followers,'Followers'],[following,'Following']].map(([v,k])=>`<div><b>${v}</b>${k}</div>`).join('');
views.codebook=['GitHub',frame(1,`<div id="gitCards">${gitCards(repos,followers,following)}</div><p id="gitDate" class="source32" role="status">${stamp(github)}</p>
<small>Contribution history</small><div class="history32"><b>${activity}</b> contributions<br><b>${streak} days</b> longest streak in period</div><p class="source32">${contributions?safeText(from)+' – '+safeText(to):'Saved snapshot · August 2020 onward'}</p>
<small>From my repositories</small><div class="repos32">${external(git+'/Passwordmanager','Passwordmanager')}<p>A web password manager built with Django and React.</p>${external(git+'/FreeCodeCamp','FreeCodeCamp')}<p>Shell exercises and practice code.</p></div>`,external(git,'Kalpesh-18'))];
const archive=[
['Computing Types using the Analogy of a Pizza Company','computing-types-using-the-analogy-of-pizza-company','Dec 2022 · 6 min','How would a pizza company handle a rush of orders? A tour of computing models through the way kitchens divide up work.','clb8alrt5000108l88wbj7hd9.md'],
['What is Cloud Computing?','what-is-cloud-computing','Nov 2022 · 5 min','What changes when you rent computing power instead of buying servers? I walk through the services and deployment options.','What%20is%20Cloud%20Computing%3F.md']];
const posts=articles?articles.value.map(([title,slug,date,brief])=>[safeText(title),encodeURIComponent(slug),safeText(date),safeText(brief),archive.find(a=>a[1]===slug)?.[4]]):archive;
views.writing=['Writing & research',frame(2,posts.map(([t,slug,date,desc,backup])=>`<div class="post32"><small>${date}</small><h3>${external(blog+slug,t)}</h3><p>${desc}</p>${backup?external(git+'/Blogs/blob/main/'+backup,'Read archived copy'):''}</div>`).join(''),external(blog,'Supernova on Hashnode'))+'<h3>Research</h3>'+paper+row('case6','Explore the verification process')];
let last=0;
window.refreshCodebook=async function(){
 const cards=$('#gitCards'),date=$('#gitDate');
 if(!cards||Date.now()-last<300000)return;
 last=Date.now();
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),5000);
 try{
  const res=await fetch('https://api.github.com/users/Kalpesh-18',{signal:control.signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!res.ok)return;
  const data=await res.json(),counts=[data.public_repos,data.followers,data.following];
  if(!counts.every(n=>Number.isSafeInteger(n)&&n>=0))return;
  cards.innerHTML=gitCards(...counts);date.textContent='GitHub profile · updated '+new Date().toLocaleDateString('en-GB');
  $('#shelf [data-view="codebook"] .tally').textContent=counts[0]+' repos';
  views.codebook[1]=views.codebook[1].replace(/<div id="gitCards">.*?<\/p>/,cards.outerHTML+date.outerHTML);
 }catch{}finally{clearTimeout(timer)}
}
})();
