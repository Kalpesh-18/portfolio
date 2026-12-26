
let state=-1;
// Project the carriage rim and the successive stone arches at different depths.
function arcade(q,w,h){
 const alpha=ease(q/.18)*(1-ease((q-.72)/.2));
 canvas.style.opacity=alpha;
 if(!alpha){museum.style.clipPath='none';if(canvas.width>300)canvas.width=1;return}
 const d=Math.min(devicePixelRatio||1,1.5,1750/Math.max(w,h));
 const cw=Math.round(w*d),ch=Math.round(h*d);
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 const c=ctx;
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
 const turn=1-ease(q/.56),cx=w*(.5+.13*turn),cy=h*(.51-.1*turn);
 const f=Math.max(h,w*.7),camera=12.6*ease(q/.97);
 const ramp=(a,b,colors)=>{const g=c.createLinearGradient(a,0,b,0);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g};
 // The opening follows the inner edge of the last stone arch.
 const depth=11.9-camera;
 if(depth>.24&&q<.78){
  const r=f*1.86/depth;
  const base=cy+2.04*f/depth;
  museum.style.clipPath="path('M "+(cx-r)+" "+base+" V "+cy+" A "+r+" "+r+" 0 0 1 "+(cx+r)+" "+cy+" V "+base+" Z')";
 }else museum.style.clipPath='none';
 function arch(r,b){
  c.beginPath();c.moveTo(cx-r,b);c.lineTo(cx-r,cy);c.arc(cx,cy,r,Math.PI,Math.PI*2);c.lineTo(cx+r,b)
 }
 function stroke(r,b,width,paint){arch(r,b);c.strokeStyle=paint;c.lineWidth=width;c.stroke()}
 for(let i=3;i>=0;i--){
  const z=[3.4,6.8,9.2,11.9][i]-camera;
  if(z<=.25)continue;
  const scale=f/z,r=(i===0?1.24:1.86)*scale,b=cy+scale*2.12;
  if(r>Math.max(w,h)*1.45)continue;
  c.save();c.globalAlpha=i?ease((q-.108-i*.04)/.14):1;
  const metal=ramp(cx-r,cx+r,['#5d260d','#e69948','#ffefb3','#a9531d','#ffd196','#78360f']);
  const stone=ramp(cx-r,cx+r,['#9e7151','#dbb594','#fbdfbb','#bd8d68','#ffebc8']);
  if(i){
   const foot=cy+scale*1.94;
   const floor=c.createLinearGradient(0,foot,0,b+scale*.3);
   floor.addColorStop(0,'#fff1d2');floor.addColorStop(.3,'#c39263');floor.addColorStop(1,'#674231');
   c.fillStyle=floor;c.fillRect(cx-r*1.16,foot,r*2.32,b-foot);
   c.fillStyle='#ffe6b7';c.fillRect(cx-r*1.16,foot,2.32*r,scale*.016);
  }
  stroke(r,b,r*.239,'#4f291c');stroke(r*.964,b,r*.144,i?'#8f6446':metal);
  stroke(r*1.044,b,r*.158,i?stone:metal);
  stroke(r*.963,b,r*.011,'#ffdf9c');stroke(r*1.12,b,r*.015,metal);
  stroke(r*1.07,b,r*.007,'#774322');
  if(i){
   for(let j=0;j<=24;j++){
    const t=j*Math.PI/24;
    c.beginPath();c.moveTo(cx+Math.cos(t)*r*.976,cy-Math.sin(t)*r*.976);
    c.lineTo(cx+Math.cos(t)*r*1.112,cy-Math.sin(t)*r*1.112);
    c.strokeStyle='#6c3b1b66';c.lineWidth=Math.max(.5,r*.003);c.stroke()
   }
   for(const side of [-1,1]){
    c.fillStyle=metal;
    for(const yy of [cy,cy+r*.035,b-r*.1,b-r*.07])c.fillRect(cx+r*(side-.14),yy,.28*r,.023*r);
   }
  }
  c.restore()
 }
 const warm=c.createLinearGradient(0,0,0,h*.23);warm.addColorStop(0,'#190b00ab');warm.addColorStop(1,'#190b0000');
 c.fillStyle=warm;c.fillRect(0,0,w,h*.23)
}
function draw(){
 const p=clamp(progress),q=clamp(progress-1),a=clamp(progress-4),b=clamp(progress-5),z=clamp(progress-3),third=progress>2,r=clamp(progress-2),second=progress>1,u=progress>5?b:progress>4?a:progress>3?z:third?r:second?q:p,away=p>=.5,mid=wasMid?(u>.078&&u<.934):(u>.096&&u<.916),flight=ease(p/.31)*(1-ease((p-.80)/.12));
 const W=main.clientWidth,H=main.clientHeight;
 line.style.transform='scaleX('+u+')';
 museum.style.opacity=ease((q-.27)/.105);
 museum.style.visibility=q>.26&&r<.97?'visible':'hidden';
 $('#art').style.visibility=p<.99?'visible':'hidden';
 exhibits.style.opacity=ease((q-.785)/.19)*(1-ease(r/.17));
 const zoom=ease(r),lab=$('#labText');
 museum.style.transform=r?'scale('+(1+1.4*zoom)+')':'none';
 const sky=$('#observatory'),iris=$('#iris');
 sky.style.opacity=ease((r-.03)/.16);sky.style.visibility=r>0&&z<.98?'visible':'hidden';
 sky.style.transform='none';
 const sweep=ease((r-.06)/.8);
 sky.style.clipPath=r>=.88?'none':'circle('+(38*(.04+2.9*sweep))+'vmax at 72% 38%)';
 iris.style.opacity=ease((r-.02)/.14)*(1-ease((r-.71)/.24));
 iris.style.transform='translate(-50%,-50%) scale('+(.04+2.9*sweep)+') rotate('+(80*sweep)+'deg)';
 const research=$('#research'),summit=$('#summit'),lift=ease(z);
 sky.style.transform=z?'translateY('+(lift*22)+'%) scale('+(1+.49*lift)+')':'none';
 summit.style.opacity=ease((z-.12)/.63);
 summit.style.visibility=z&&a<.97?'visible':'hidden';
 summit.style.transform='scale('+(1+.22*(1-lift))+')';
 summit.style.transformOrigin='75% 40%';
 research.style.opacity=ease((z-.68)/.28)*(1-ease(a/.18));
 const reading=$('#readingRoom'),depart=$('#depart'),books=$('#books'),platformView=$('#platformScene');
 const dawn=ease(b),night=ease(a);
 books.style.visibility=a&&b<1?'visible':'hidden';
 books.style.opacity=ease((a-.10)/.68);
 books.style.transform='scale('+(1+.32*(1-night)+.42*dawn)+')';
 reading.style.opacity=ease((a-.67)/.28)*(1-ease(b/.2));
 platformView.style.visibility=b?'visible':'hidden';
 platformView.style.opacity=ease((b-.12)/.65);
 platformView.style.transform='scale('+(1+.14*(1-dawn))+')';
 depart.style.opacity=ease((b-.68)/.27);
 
 lab.style.opacity=ease((r-.71)/.26)*(1-ease(z/.2));lab.style.translate='0 '+(24*(1-zoom))+'px';
 arcade(q,W,H);
 home.style.opacity=1-ease((p-.018)/.16);rail.style.opacity=ease((p-.84)/.16)*(1-ease(q/.18));
 home.style.transform='translateY('+(-42*p)+'px)';rail.style.transform='translateY('+(38*(1-p))+'px)';
 insideScene.style.opacity=ease((p-.39)/.13);
 pass.style.opacity=flight;pass.style.visibility=flight>0?'visible':'hidden';

 if(flight>0){
  const f=Math.max(W*.64,H*.94);
  const lift=ease((p-.018)/.48), t=ease((p-.045)/.89);
  // Frame the train below the overlook. Track its height in viewport units.
  const initial=Math.max(1.85,1.9*W/H)*1270;
  const dist=initial*Math.pow(65/initial,t);
  const centerY=.5+.72*(1-lift)+.08*(1-t)**2;
  const centerX=.5-.16*(1-t)**2;
  coach.style.perspective=f+'px';
  car.style.transform='translate3d('+((centerX-.5)*W*dist/f)+'px,'+((centerY-.5)*H*dist/f)+'px,'+(f-dist)+'px) rotateY('+(-13*(1-t)**2)+'deg)';
  coach.style.opacity=ease((p-.055)/.235)*(1-ease((p-.755)/.105));
  const open=ease((p-.435)/.235);
  left.style.transform='translateX('+(-open*102)+'%)';right.style.transform='translateX('+(open*102)+'%)';
  valley.style.maskImage='linear-gradient(black '+(100-120*ease((p-.395)/.18))+'%,transparent '+(120-120*ease((p-.395)/.18))+'%)';
  const light=ease((p-.105)/.18);
  fog.style.opacity=.58*(1-ease((p-.12)/.22));
  shade.style.opacity=light*(1-ease((p-.73)/.16));
 }
 const mode=mid?Math.floor(progress)*2+1:Math.round(progress)*2;
 if(state===mode)return;
 wasMid=mid;state=mode;previous=away;
 const focused=document.activeElement,restore=[home,rail,ride,exhibits,lab,research,reading,depart].some(el=>el.contains(focused));
 home.inert=mode!==0;rail.inert=mode!==2;exhibits.inert=mode!==4;lab.inert=mode!==6;research.inert=mode!==8;reading.inert=mode!==10;depart.inert=mode!==12;main.classList.toggle('night',[6,8,10].includes(mode));main.classList.toggle('farewell',mode===12);
 main.classList.toggle('moving',mid);main.classList.toggle('away',mode===2||mode===3);main.classList.toggle('hall',mode===4);ride.hidden=!mid;
 atmosphere();
 $('#art').setAttribute('aria-hidden',String(mode!==0));
 const stops=['Arrival','Railway','Gallery','My work','Skills','Reading room','Departure'];
 const leg=Math.floor(progress);
 const n=Math.round(progress);
 via.innerHTML='0'+(n+1)+' <b></b> '+['The arrival','Mountain railway','Featured work','My work','Skills','Reading room','Departure'][n];
 for(const [id,label,dest] of [['roomPrev','Previous',stops[mid?leg:(n+6)%7]],['roomNext','Next',stops[mid?leg+1:(n+1)%7]]]){
  const btn=$('#'+id);btn.setAttribute('aria-label',label+' room, '+dest)
 }

 if(!panel.open&&restore)$('#roomNext').focus({preventScroll:true});
}
// A single transparent surface follows the active painting, including its mobile crop.
function installAtmosphere(){
 const layers=['art','inside','hall','observatory','summit','books','platformScene'].map(id=>document.getElementById(id));
 const layer=document.createElement('canvas');layer.className='atmos';layer.setAttribute('aria-hidden','true');
 const g=layer.getContext('2d'),tau=Math.PI*2;
 let active=-1,time=0,previous=0,handle=0;
 function fit(){
  if(active<0)return;
  const parent=layers[active],w=parent.clientWidth,h=parent.clientHeight;
  const d=Math.min(devicePixelRatio||1,1.4,1550/Math.max(w,h)),style=getComputedStyle(parent);
  const last=str=>str.split(',').pop().trim();
  const align=str=>{const p=last(str);return p.endsWith('%')?parseFloat(p)/100:.5};
  const size=last(style.backgroundSize),s=size.startsWith('auto ')&&size.endsWith('%')?parseFloat(size.slice(5))*.01*h/941:Math.max(w/1672,h/941);
  layer.width=w*d;layer.height=h*d;
  g.setTransform(s*d,0,0,s*d,(w-1672*s)*align(style.backgroundPositionX)*d,(h-941*s)*align(style.backgroundPositionY)*d)
 }
 function glow(x,y,r,color,alpha){
  const f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color);f.addColorStop(1,'transparent');
  g.save();g.globalCompositeOperation='screen';g.globalAlpha*=alpha;g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
 }
 function stroke(x,y,X,Y,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
 function face(c,...points){g.fillStyle=c;g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();g.fill()}
 // Track coordinates are in artwork pixels. Each carriage rides on two bogies.
 const track=[[875,608],[843,630],[807,643],[766,652],[725,661],[684,671],[643,684],[604,700],[571,718],[550,742],[542,772],[544,806],[553,847]];
 function railPoint(u){
  const i=Math.max(0,Math.min(11,Math.floor(u))),k=u-i;
  return [0,1].map(j=>track[i][j]+k*(track[i+1][j]-track[i][j]))
 }
 function train(t){
  const front=((t+7)%18)*.91-1;
  for(let car=2;car>=0;car--){
   const u=front-car*2.07;
   if(u<1.25||u>10.8)continue;
   const [x,y]=railPoint(u),[X,Y]=railPoint(Math.max(.7,u-1.95));
   const s=.65+u*.05,w=18*s,h=47*s;
   const pt=(a,b,c)=>[x+(X-x)*a+b*w*(1-.09*a),y+(Y-y)*a-c*h*(1-.09*a)-b*2];
   g.save();g.globalAlpha=Math.min(1,(u-1.25)/1.55,(10.8-u)/1.35);
   const wall=(lo,hi,z,q,color)=>face(color,pt(lo,1,z),pt(hi,1,z),pt(hi,1,q),pt(lo,1,q));
   wall(0,1,.08,.95,'#502910');wall(.01,.99,.24,.93,'#be601d');
   for(let j=0;j<7;j++){
    const a=.045+j*.134;wall(a,a+.107,.48,.84,'#321f1b');wall(a+.011,a+.083,.49,.805,j%3?'#f5ae4c':'#8f5935');
    wall(a+.02,a+.049,.51,.79,'#ffdb83')
   }
   wall(0,1,.4,.44,'#ffe19d');wall(0,1,.86,.9,'#ffd187');
   for(let j of [.2,.8])disc(...pt(j,.75,.1),4*s,'#241a17');
   face('#653523',pt(0,-1,.07),pt(0,1,.07),pt(0,1,1),pt(0,-1,1));
   face('#de7521',pt(0,-1,.2),pt(0,1,.2),pt(0,1,.93),pt(0,-1,.93));
   face('#fec460',pt(0,-1,.44),pt(0,1,.44),pt(0,1,.92),pt(0,-1,.92));
   for(let j of [-.9,-.28,.34])face('#3c3027',pt(0,j,.54),pt(0,j+.54,.54),pt(0,j+.54,.86),pt(0,j,.86));
   face('#754e37',pt(0,-1,1),pt(0,1,1),pt(1,1,1),pt(1,-1,1));
   face('#e8b77b',pt(0,-1,1),pt(0,.4,1),pt(1,.4,1),pt(1,-1,1));
   stroke(...pt(0,-1,.95),...pt(0,1,.95),'#fff2bd',2);
   if(!car)for(const b of [-.66,.66]){let p=pt(0,b,.34);glow(...p,22*s,'#ff9c30',1);disc(...p,3.25*s,'#fffddd')}
   g.restore()
  }
 }
 // Each group of points represents a distinct skill category.
 const skies=[
 [[-118,8],[-63,-23],[-14,-12],[34,-72],[82,-38],[125,-62]],
 [[-112,13],[-58,-6],[-25,-61],[17,-9],[75,-51],[124,-33]],
 [[-118,-60],[-78,-8],[-32,-50],[14,0],[68,-41],[117,2]],
 [[-121,-33],[-58,-76],[-10,-15],[28,-44],[76,-20],[126,-71]],
 [[-126,-27],[-85,-42],[-59,-18],[-10,-71],[51,-34],[125,-49]],
 [[-125,-55],[-71,-30],[-46,9],[23,-68],[91,-9],[123,-43]]
 ];
 let skyKey=0,pattern=skies[0].map(p=>p.slice());
 function constellation(t){
  const k=Math.max(0,[...shelf.children].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
  skyKey=k;
  g.save();g.translate(1198,194);
  pattern.forEach((p,j)=>{
   for(let a=0;a<2;a++)p[a]+=(skies[skyKey][j][a]-p[a])*(reduced()?1:.16);
   if(j)stroke(...pattern[j-1],...p,'#ffe8b975',1.3);
   glow(...p,19,'#fdd396',.4+.19*Math.sin(t*1.5+j));
   disc(...p,k===j?3.9:2.25,'#fff2c8')
  });
  g.restore()
 }
 function scenery(t){
  g.save();
  if(active===0||active===6){
   const cx=active===0?1312:1130;
   for(let j=0;j<3;j++){
    let a=cx+j*124+25*Math.sin(t*.22+j);
    const sun=g.createLinearGradient(a,80,a-220,680);
    sun.addColorStop(0,'#ffe19a00');sun.addColorStop(.48,'#fff2ad22');sun.addColorStop(1,'#ffe89a00');
    face(sun,[a,60],[a+17,60],[a-170,720],[a-345,720])
   }
  }
  if(active===1){
   for(let i=0;i<12;i++){
    const u=(i*.32+t*.32)%1;
    glow(897+Math.sin(i*5)*42+u*38,643-28*u,24+u*29,'#e5f7ff',.12*Math.sin(u*Math.PI))
   }
  }
  if(active===2){
   for(let i=0;i<3;i++){
    const X=1672*(.16+.34*i);
    glow(X,453,186,'#ffdb92',.13+.07*Math.sin(t*.84+i*2))
   }
  }
  if(active===3){
   const n=Number(tiles28.dataset.highlight||0);
   if(n){const a=t*.24+n*.89;
    const x=1250+Math.cos(a)*230,y=338+Math.sin(a)*88-(x-1250)*.23;
    stroke(1250,338,x,y,'#ffe5ae60',1.5);glow(x,y,30,'#ffdb8f',.7);disc(x,y,4,'#fff3cb')}
  }
  if(active===4)constellation(t);
  if(active===5){
   for(let i=0;i<3;i++){
    const u=(t*.12+i/3)%1;
    glow(1070+Math.sin(t*.7+i)*64,600-u*245,48,'#ffce79',.22*Math.sin(u*Math.PI))
   }
  }
  g.restore()
 }
 function waterfall(t){
  for(let i=0;i<64;i++){
   const r=(t*.76+i*.317)%1;
   const x=858+(i*37%76)+34*(1-Math.exp(-7*r))-r*12;
   const y=476+165*r*r;
   stroke(x,y,x+1.5,y+4+16*r,'rgba(223,241,255,'+(.58*Math.sin(r*Math.PI))+')',1.6)
  }
  glow(643,148,105,'#ffb65f',.4+.075*Math.sin(t*2))
 }
 function meteor(t){
  for(let j=0;j<2;j++){
   const u=((t+3.1*j+1)%6.6)/2.1;if(u>1)continue;
   const x=1370-560*u-j*272,y=28+198*u;
   g.save();g.globalAlpha=Math.sin(u*Math.PI);
   for(let k=0;k<22;k++)stroke(x+4*k,y-1.42*k,x+4*k+4,y-1.42*(k+1),'rgba(255,242,200,'+(.9-k*.04)+')',1.8);
   disc(x,y,2,'#fff7c7');glow(x,y,12,'#ffeec9',.9);g.restore()
  }
 }
 function orbit(t){
  for(let j=0;j<6;j++){
   const a=t*(.45+.07*j)+j*1.62;
   const x=1250+Math.cos(a)*(126+j*34),y=338+Math.sin(a)*47-(x-1250)*.23;
   glow(x,y,15,'#ffce74',.85);disc(x,y,2.8,'#fff4ab')
  }
 }
 function steam(t){
  for(let j=0;j<29;j++){
   const k=(t*.22+j*.15+j*.003)%1;
   glow(1420+k*196+Math.sin(j*7)*34,438-k*260+Math.cos(j*4)*22,35+98*k,'#fff1d9',.29*Math.sin(k*Math.PI))
  }
 }
 function paint(){
  g.save();g.resetTransform();g.clearRect(0,0,layer.width,layer.height);g.restore();
  scenery(time);if(active===0)train(time);
  if(active===0||active===6){
   for(let j=0;j<5;j++){
    const u=(time*.039+j*.016)%1,x=1700-u*1790,y=165+j%3*19+34*Math.sin(5*u+j*.3);
    const wing=5*Math.sin(time*6+j);
    g.beginPath();g.moveTo(x-9,y-wing);g.quadraticCurveTo(x-3,y-4,x,y+2);g.quadraticCurveTo(x+4,y-4,x+9,y-wing);
    g.strokeStyle='rgba(49,52,60,.63)';g.lineWidth=1.8;g.stroke()
   }
  }
  if(active===2||active===5||active===1){
   for(let j=0;j<46;j++){
    const u=(j*.373+time*(.04+j%5*.009))%1;
    const x=(active===5?845:480)+j*223%825+45*Math.sin(time*.47+j),y=800-690*u;
    g.globalAlpha=.8*Math.sin(Math.PI*u);disc(x,y,1+j%4*.53,'#fff0ae');g.globalAlpha=1
   }
  }
  if(active===4){
   for(let j=0;j<48;j++){
    g.globalAlpha=.47+.44*Math.sin(time*(1+j%3*.4)+j);
    disc(220+j*317%1420,35+j*67%287,1+j%3*.48,'#fff4d6')
   }g.globalAlpha=1
  }
  if(active===1)waterfall(time);
  if(active===3){
   orbit(time);
   for(let j=0;j<5;j++){
    const a=time*(.45+.07*j)+j*1.62;
    for(let k=1;k<18;k++){
     const x=1250+Math.cos(a-k*.024)*(126+j*34);
     g.globalAlpha=(18-k)/24;disc(x,338+Math.sin(a-k*.024)*47-(x-1250)*.23,2.3-k*.09,'#ffda92')
    }
   }g.globalAlpha=1
  }
  if(active===4)meteor(time);
  if(active===5){
   glow(1030,544,135,'#ffb761',.4+.12*Math.sin(2*time));
   const u=(time*.085+.16)%1;
   glow(1330-u*180,413+u*62,11,'#ffe3a7',Math.sin(u*Math.PI))
  }
  if(active===5||active===6){
   for(let j=0;j<13;j++){
    const r=(time*(.055+.004*(j%4))+j*.297)%1;
    const x=active===5?1030+135*Math.sin(j*17+r*3):1600-860*r;
    const y=active===5?600-r*345:240+(j*137%340)+r*290+35*Math.sin(j+time*1.5);
    g.save();g.translate(x,y);g.globalAlpha=Math.sin(Math.PI*r)*.87;
    if(active===5){glow(0,0,10,'#ffc067',.64);disc(0,0,2.1,'#ffecad')}
    else{g.rotate(j+time*1.7);g.beginPath();g.ellipse(0,0,6+3*Math.cos(time+j),2.5,0,0,tau);g.fillStyle=j%2?'#b56227':'#d5953a';g.fill()}
    g.restore()
   }
  }
  if(active===6)steam(time)
 }
 function tick(now){
  handle=0;
  if(!previous)previous=now;
  if(now-previous>=(active===2||active===5?48:32)){time+=Math.min(80,now-previous)/1000;previous=now;paint()}
  handle=requestAnimationFrame(tick)
 }
 shelf.addEventListener('click',()=>{if(active===4&&reduced())paint()});
 function sync(){
  const scene=Math.max(0,Math.min(6,Math.round(progress)));
  const next=scene;
  if(active!==next){
   active=next;layer.remove();
   if(active>=0){layers[active].append(layer);fit();paint()}
  }
  if(handle)cancelAnimationFrame(handle);
  handle=previous=0;
  if(active>=0&&!reduced()&&!document.hidden&&!panel.open&&!main.classList.contains('moving'))handle=requestAnimationFrame(tick)
 }
 new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('asleep',document.hidden);sync()});
 window.addEventListener('resize',()=>{if(active>=0){fit();paint()}});
 motion.addEventListener('click',sync);media.addEventListener('change',sync);
 return sync
}
const atmosphere=installAtmosphere();

let velocity=0, pending=0, last=-Infinity, lastDir=0;
function animate(now){
 frameId=0;
 // Measure between successive animation frames, never from the end of draw().
 const dt=stamp===null?0:Math.min(42,Math.max(0,now-stamp));stamp=now;
 if(automatic){
   automatic.elapsed+=dt;
   const u=clamp(automatic.elapsed/automatic.duration);
   progress=automatic.from+(target-automatic.from)*ease(u);
   if(u===1){automatic=null;progress=target}
 }else if(dt){
   // Critically damped motion, bounded by the previously approved travel speed.
   const gap=target-progress,omega=.016;
   const k=velocity-omega*gap,decay=Math.exp(-omega*dt);
   const next=target+(-gap+k*dt)*decay;
   const step=Math.sign(gap)*Math.min(Math.abs(gap),Math.abs(next-progress),dt/2700);
   velocity=Math.sign(gap)*Math.min(Math.abs((velocity-omega*k*dt)*decay),1/2700);
   progress=limit(progress+step);
   if(Math.abs(target-progress)<.00003){progress=target;velocity=0}
 }
 draw();
 if(progress!==target||automatic)frameId=requestAnimationFrame(animate);
 else stamp=null;
}
function queue(){if(!frameId){stamp=null;frameId=requestAnimationFrame(animate)}}
function travel(to){
 warmRooms();
 if(Math.abs(progress-to)>1.2){automatic=null;velocity=0;pending=0;lastDir=0;progress=target=to;draw();return}
 if(automatic&&to===target&&!reduced())return;
 target=to;automatic=null;velocity=0;pending=0;lastDir=0;last=-Infinity;
 if(reduced()||target===progress){progress=target;draw();return}
 automatic={from:progress,elapsed:0,duration:Math.max(550,Math.abs(to-progress)*3800)};queue()
}
function nudge(step){
 warmRooms();
 if(!step)return;
 if(reduced()){if(performance.now()-last>180)travel(next(step));last=performance.now();return}
 const now=performance.now(),sign=Math.sign(step);
 if(now-last>180)pending=0;
 // Ignore isolated trackpad recoil, but accumulate intentional fine movement.
 if((lastDir&&sign!==lastDir)||automatic){
   pending=Math.sign(pending)===sign?pending+step:step;
   if(Math.abs(pending)<.0035){last=now;return}
   step=pending;
 }
 pending=0;
 if(!automatic&&(Number.isInteger(target)&&target>0&&target<6)&&sign===lastDir&&(Math.abs(progress-target)>.002||now-last<165)){last=now;return}
 if(automatic||sign!==lastDir){target=progress;velocity=0;automatic=null}
 last=now;lastDir=sign;
 const prior=target;target=limit(target+step);
 const stop=sign>0?Math.floor(prior)+1:Math.ceil(prior)-1;
 if(sign*(target-stop)>-.035)target=limit(stop);
 queue()
}
trip.addEventListener('wheel',e=>{
 if(panel.open||e.ctrlKey||e.metaKey||!e.deltaY)return;
 e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?28:e.deltaMode===2?110:1);
 nudge(Math.sign(dy)*Math.min(.115,Math.abs(dy)/1010))
},{passive:false});
let start,offset,turn,dir=0,origin,draggedRoom=false;
trip.addEventListener('touchstart',e=>{draggedRoom=false;start=e.touches.length===1?e.touches[0].clientY:null;origin=progress;turn=offset=start;dir=0},{passive:true});
trip.addEventListener('touchmove',e=>{if(start==null||e.touches.length!==1)return;
 const y=e.touches[0].clientY;if(!draggedRoom&&Math.abs(y-start)<=6)return;draggedRoom=true;const delta=offset-y;if(!delta)return;if(Math.sign(delta)!==dir&&Math.abs(delta)>1){turn=offset;dir=Math.sign(delta)}if(!reduced())nudge(delta/(trip.clientHeight*.72));offset=y},{passive:true});
trip.addEventListener('touchend',()=>{
 if(start!=null&&draggedRoom){
  const delta=turn-offset;
  if(Math.abs(delta)>42)travel(limit(delta>0?Math.floor(origin+.045)+1:Math.ceil(origin-.045)-1));
  else if(!reduced())travel(Math.round(progress))
 }
 start=null});
trip.addEventListener('touchcancel',()=>{if(start!=null&&draggedRoom&&!reduced())travel(Math.round(progress));start=null;draggedRoom=false});window.addEventListener('resize',draw);
function stepRoom(dir){
 if(changing)return;
 if(main.classList.contains('moving')){travel(dir<0?Math.floor(progress):Math.ceil(progress));return}
 const from=Math.round(progress),to=(from+dir+7)%7;
 if(Math.abs(to-from)>1)changeScreen(()=>travel(to));else travel(to)
}
$('#roomPrev').onclick=()=>stepRoom(-1);
$('#roomNext').onclick=()=>stepRoom(1);
for(let k=0;k<12;k++){
 let dot=document.createElement('i');dot.style.cssText='left:'+(53+((k*29)%45))+'%;top:'+(8+((k*43)%53))+'%;animation-delay:-'+k*.41+'s';$('#stars').append(dot)
}
motion.addEventListener('click',()=>{if(reduced())travel(Math.round(progress))});media.addEventListener('change',()=>{if(reduced())travel(Math.round(progress))});
document.addEventListener('keydown',e=>{if(panel.open||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented)return;const n=e.key==='Home'?0:e.key==='End'?6:['ArrowDown','ArrowRight','PageDown'].includes(e.key)?next(1):['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?next(-1):null;if(n!==null){e.preventDefault();if(!e.repeat)travel(n)}});
document.querySelectorAll('main button[data-view]').forEach(b=>b.setAttribute('aria-haspopup','dialog'));
draw();
