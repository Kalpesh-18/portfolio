function mountStatGo(){
 const stage=$('#content .stage');
 stage.className='stage statStage';
 stage.innerHTML=`<div class="statDash">
 <div class="statHead"><strong>StatGo</strong><span>Synthetic week</span></div>
 <div class="statFilters"><select aria-label="Filter by day"></select><select aria-label="Filter by domain"></select></div>
 <div class="statNumbers" aria-live="polite"></div>
 <div class="statLine">Activity by hour <span>Less ░ ▒ ▓ More</span></div>
 <div class="statHeat" role="group" aria-label="Browsing minutes by day and hour"></div>
 <output class="statRead"></output>
 <div class="statLine">Time by domain <span>Minutes</span></div><div class="statRank"></div>
 <div class="statFoot"><button>Reset filters</button><button>Export CSV ↓</button></div></div>`;
 const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],sites=['github.com','leetcode.com','youtube.com','hashnode.dev','wikipedia.org'];
 const [day,site]=stage.querySelectorAll('select'),[reset,save]=stage.querySelectorAll('button');
 [day,site].forEach((el,i)=>[i?'All domains':'Full week',...(i?sites:days)].forEach((n,j)=>el.add(new Option(n,j-1))));
 const rows=[];
 let seed=902;
 function rand(n){seed=seed*16807%2147483647;return seed%n}
 for(let d=0;d<7;d++)for(let h=7;h<=22;h++){
  if(rand(100)>(h>=18||h===9?76:38))continue;
  let s=h>=20&&rand(2)?2:rand(5);
  rows.push({d,h,s,m:5+rand(39)});
  if(rand(3)===0)rows.push({d,h,s:(s+1)%5,m:3+rand(13)})
 }
 const sum=a=>a.reduce((v,r)=>v+r.m,0),fmt=m=>m<60?m+'m':Math.floor(m/60)+'h '+m%60+'m';
 let data;
 function render(){
  data=rows.filter(r=>(day.value<0||r.d==day.value)&&(site.value<0||r.s==site.value));
  const rank=sites.map((name,i)=>[name,sum(data.filter(r=>r.s===i))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  $('.statNumbers').innerHTML=[['Time online',fmt(sum(data))],['Sessions',data.length],['Domains',rank.length]].map(([label,n])=>`<div><b>${n}</b>${label}</div>`).join('');
  const heat=$('.statHeat'),read=$('.statRead');
  heat.innerHTML='<i></i>'+Array.from({length:16},(_,j)=>'<i>'+([0,4,8,12,15].includes(j)?j+7:'')+'</i>').join('');
  let peak=null;
  function select(cell){
   heat.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
   cell.setAttribute('aria-pressed','true');read.textContent=cell.title
  }
  days.forEach((name,d)=>{
   const label=document.createElement('i');label.textContent=name;heat.append(label);
   for(let h=7;h<=22;h++){
    const matches=data.filter(r=>r.d===d&&r.h===h),m=sum(matches),b=document.createElement('button');
    b.title=name+' '+h+':00 · '+m+' min'+(m?' · '+matches.map(r=>sites[r.s]).join(', '):'');
    b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed','false');
    b.style.background=m?'hsl('+(168-125*m/60)+' 62% '+(32+46*m/60)+'%)':'#ffffff10';
    b.disabled=!m;b.onclick=b.onfocus=b.onpointerenter=()=>{if(m)select(b)};
    if(m&&(!peak||peak.m<m))peak={m,b};
    heat.append(b)
   }
  });
  if(peak)select(peak.b);else read.textContent='No sessions match these filters.';
  $('.statRank').innerHTML=rank.map(([name,m])=>`<div><span>${name}</span><i style="--pct:${100*m/rank[0][1]}%"></i><b>${m}</b></div>`).join('');
  save.disabled=!data.length
 }
 day.onchange=site.onchange=render;reset.onclick=()=>{day.value=site.value=-1;render()};
 save.onclick=()=>{
  const csv=['Day,Hour,Domain,Minutes',...data.map(r=>[days[r.d],r.h,sites[r.s],r.m].join(','))].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='statgo-synthetic.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 };
 render()
}
