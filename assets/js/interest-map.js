(() => {
  const root=document.getElementById('interest-archipelago'); if(!root)return;
  const canvas=root.querySelector('.interest-terrain'),ctx=canvas.getContext('2d'),layer=root.querySelector('.interest-label-layer'),tooltip=root.querySelector('.interest-tooltip'),resetButton=document.querySelector('.interest-reset');

  const periods=[
    {label:'3歳頃',x:-4.75},{label:'中学生頃',x:-2.65},{label:'大学',x:-.55},{label:'修士2年',x:1.55},{label:'博士 / NOW',x:4.35}
  ];
  const fields=[
    {id:'moving',label:'動くもの',sub:'MOVING THINGS',y:2.65,start:-4.75,end:4.55,w:.52,phase:.2,pattern:'horizontal'},
    {id:'living',label:'生き物',sub:'LIVING THINGS',y:1.35,start:-4.65,end:4.55,w:.5,phase:1.1,pattern:'dots'},
    {id:'perception',label:'他者の視点 / 知覚',sub:'OTHER PERSPECTIVE',y:.25,start:-4.15,end:4.55,w:.5,phase:4.0,pattern:'diagonal'},
    {id:'space',label:'宇宙',sub:'SPACE',y:-1.65,start:-2.65,end:4.55,w:.56,phase:2.2,pattern:'cross'},
    {id:'octopus',label:'タコ',sub:'OCTOPUS',y:.0,start:-.55,end:4.55,w:.47,phase:3.1,pattern:'vertical'},
    {id:'micro',label:'ミクロ',sub:'MICRO',y:-1.05,start:1.45,end:4.55,w:.52,phase:5.1,pattern:'microdots'},
    {id:'scale',label:'尺度を超える',sub:'BEYOND SCALE',y:-1.45,start:1.5,end:4.55,w:.45,phase:6.0,pattern:'waves'},
    {id:'life',label:'生命 / 非生命',sub:'LIFE / NON-LIFE',y:.72,start:.7,end:4.55,w:.5,phase:1.7,pattern:'rings'},
    {id:'city',label:'都市',sub:'CITY',y:2.1,start:3.82,end:4.65,w:.42,phase:2.7,pattern:'grid',emerging:true},
    {id:'train',label:'電車',sub:'TRAIN',y:1.45,start:3.86,end:4.65,w:.38,phase:3.7,pattern:'rails',emerging:true},
    {id:'everyday',label:'生活',sub:'EVERYDAY LIFE',y:.92,start:3.78,end:4.65,w:.42,phase:4.7,pattern:'sparse',emerging:true}
  ];

  // Work intervals are intentionally editable prototypes: x1/x2 express making/research duration, not only exhibition date.
  const works=[
    {label:'「☆¿※◉♯」が私を擬物化すると',year:'2023',x1:-.42,x2:.08,y:.45,tags:'NON-HUMAN · PERCEPTION',color:'#e4572e'},
    {label:'タコになるための習作',year:'2023',x1:-.28,x2:.18,y:.03,tags:'OCTOPUS · BODY · PERCEPTION',color:'#2e86ab'},
    {label:'擬タコ化',year:'2023',x1:-.12,x2:.46,y:.24,tags:'OCTOPUS · MOVEMENT · PERCEPTION',color:'#6a4c93'},
    {label:'軌道フォント',year:'2023–',x1:.02,x2:2.15,y:-1.55,tags:'SPACE · SCALE · TRANSLATION',color:'#f2a900',ongoing:false},
    {label:'一緒に暮らした生物たちが見ていたものを翻訳する。',year:'2023',x1:-.18,x2:.34,y:.82,tags:'LIVING THINGS · PERCEPTION',href:'works/translate-creatures.html',color:'#2a9d8f'},
    {label:'月面ミクロ彫刻展示会「Noah’s Ark」',year:'2024–',x1:1.55,x2:3.12,y:-1.38,tags:'SPACE · MICRO · BEYOND SCALE',href:'works/noahs-ark.html',color:'#d1495b'},
    {label:'人魚の肉',year:'2024',x1:1.72,x2:2.42,y:.22,tags:'MICRO · LIFE · NON-HUMAN',href:'works/mermaids-flesh.html',color:'#4d908e'},
    {label:'THE HUMAN BIRTH',year:'2025–',x1:2.58,x2:4.48,y:.5,tags:'MICRO · LIFE · MOVEMENT',href:'works/human-birth.html',color:'#577590',ongoing:true}
  ];

  const state={rotX:-.045,rotY:-.025,zoom:1,dragging:false,px:0,py:0},initial={rotX:-.045,rotY:-.025,zoom:1}; let width=0,height=0,dpr=1,raf=0;
  function rotate(x,y,z){const cy=Math.cos(state.rotY),sy=Math.sin(state.rotY),cx=Math.cos(state.rotX),sx=Math.sin(state.rotX);const x1=x*cy-z*sy,z1=x*sy+z*cy;return{x:x1,y:y*cx-z1*sx,z:y*sx+z1*cx};}
  function project(x,y,z=0){const p=rotate(x,y,z),s=Math.min(width/11.3,height/7.0)*state.zoom;return{x:width*.51+p.x*s,y:height*.52-p.y*s,depth:p.z,scale:s};}
  function fieldWidth(f,x){const span=Math.max(.2,f.end-f.start),t=Math.max(0,Math.min(1,(x-f.start)/span));let grow=.62+.38*Math.sin(Math.min(1,t)*Math.PI*.72);if(f.emerging)grow=.45+.55*t;return f.w*grow;}
  function centerY(f,x){const t=(x-f.start)/Math.max(.2,f.end-f.start);let drift=Math.sin(t*3.0+f.phase)*.08;if(x>1.15&&x<2.75){const k=Math.sin((x-1.15)/1.6*Math.PI);if(['space','micro','scale'].includes(f.id))drift+=(-1.25-f.y)*.48*k;if(['micro','life'].includes(f.id))drift+=(-.15-f.y)*.13*k;}if(x>-.7&&x<1.0){const k=Math.sin((x+.7)/1.7*Math.PI);if(['octopus','perception'].includes(f.id))drift+=(.12-f.y)*.34*k;}if(x>3.7&&['city','train','everyday'].includes(f.id))drift+=(1.48-f.y)*.18;return f.y+drift;}
  function territoryPath(f){const top=[],bottom=[],steps=70;for(let i=0;i<=steps;i++){const x=f.start+(f.end-f.start)*i/steps,h=fieldWidth(f,x),cy=centerY(f,x),wiggle=Math.sin(i*.73+f.phase)*.035;top.push([x,cy+h+wiggle,.02]);bottom.push([x,cy-h-wiggle,.02]);}return top.concat(bottom.reverse());}
  function screenPath(points){const out=[];points.forEach(p=>out.push(project(...p)));return out;}
  function traceScreen(points){ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();}
  function drawPattern(f,poly){ctx.save();traceScreen(poly);ctx.clip();const xs=poly.map(p=>p.x),ys=poly.map(p=>p.y),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);ctx.strokeStyle='rgba(20,20,20,.075)';ctx.fillStyle='rgba(20,20,20,.09)';ctx.lineWidth=.65;
    const line=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
    if(f.pattern==='horizontal')for(let y=minY;y<maxY;y+=9)line(minX,y,maxX,y);
    else if(f.pattern==='vertical')for(let x=minX;x<maxX;x+=10)line(x,minY,x,maxY);
    else if(f.pattern==='diagonal')for(let x=minX-(maxY-minY);x<maxX;x+=12)line(x,maxY,x+(maxY-minY),minY);
    else if(f.pattern==='cross'){for(let x=minX-(maxY-minY);x<maxX;x+=16){line(x,maxY,x+(maxY-minY),minY);line(x,minY,x+(maxY-minY),maxY);}}
    else if(['dots','microdots','sparse'].includes(f.pattern)){const gap=f.pattern==='microdots'?7:f.pattern==='sparse'?18:11,r=f.pattern==='microdots'?.65:1;for(let y=minY;y<maxY;y+=gap)for(let x=minX+(Math.round(y/gap)%2)*gap*.5;x<maxX;x+=gap){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}}
    else if(f.pattern==='grid'){for(let y=minY;y<maxY;y+=13)line(minX,y,maxX,y);for(let x=minX;x<maxX;x+=13)line(x,minY,x,maxY);}
    else if(f.pattern==='rails')for(let y=minY;y<maxY;y+=16){line(minX,y,maxX,y);line(minX,y+3,maxX,y+3);}
    else if(f.pattern==='waves')for(let y=minY;y<maxY;y+=12){ctx.beginPath();for(let x=minX;x<=maxX;x+=5){const yy=y+Math.sin(x*.07)*2.2;x===minX?ctx.moveTo(x,yy):ctx.lineTo(x,yy);}ctx.stroke();}
    else if(f.pattern==='rings'){const cx=(minX+maxX)/2,cy=(minY+maxY)/2;for(let r=10;r<Math.max(maxX-minX,maxY-minY);r+=14){ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke();}}
    ctx.restore();}
  function drawTime(){ctx.save();ctx.font='9px Arial';ctx.fillStyle='rgba(20,20,20,.48)';ctx.textAlign='center';periods.forEach(p=>{const a=project(p.x,3.25,0),b=project(p.x,-2.75,0);ctx.beginPath();ctx.moveTo(a.x,a.y+22);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba(20,20,20,.065)';ctx.lineWidth=.6;ctx.setLineDash([2,7]);ctx.stroke();ctx.setLineDash([]);ctx.fillText(p.label,a.x,a.y+6);});const left=project(-5.05,3.25),right=project(4.8,3.25);ctx.beginPath();ctx.moveTo(left.x,left.y+18);ctx.lineTo(right.x,right.y+18);ctx.strokeStyle='rgba(20,20,20,.2)';ctx.stroke();ctx.textAlign='left';ctx.fillStyle='rgba(20,20,20,.36)';ctx.fillText('TIME →',left.x,left.y-7);ctx.restore();}
  function drawFields(){fields.forEach(f=>{const poly=screenPath(territoryPath(f));ctx.save();traceScreen(poly);ctx.fillStyle='rgba(255,255,255,.86)';ctx.fill();ctx.strokeStyle=f.emerging?'rgba(20,20,20,.22)':'rgba(20,20,20,.31)';ctx.lineWidth=.8;if(f.emerging)ctx.setLineDash([3,6]);ctx.stroke();ctx.restore();drawPattern(f,poly);});}
  function workRibbon(w){const pts=[],steps=24;const thickness=.055;for(let i=0;i<=steps;i++){const x=w.x1+(w.x2-w.x1)*i/steps,yy=w.y+Math.sin(i*.52+w.x1)*.035;pts.push([x,yy+thickness,.15]);}for(let i=steps;i>=0;i--){const x=w.x1+(w.x2-w.x1)*i/steps,yy=w.y+Math.sin(i*.52+w.x1)*.035;pts.push([x,yy-thickness,.15]);}return pts;}
  function drawWorks(){works.forEach(w=>{const poly=screenPath(workRibbon(w));ctx.save();traceScreen(poly);ctx.globalAlpha=.9;ctx.fillStyle=w.color;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=w.color;ctx.lineWidth=1;ctx.stroke();if(w.ongoing){const end=project(w.x2,w.y,.15);const fade=ctx.createLinearGradient(end.x-34,end.y,end.x+8,end.y);fade.addColorStop(0,w.color);fade.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=fade;ctx.fillRect(end.x-34,end.y-5,42,10);}ctx.restore();});}
  function drawShip(){const c=project(4.48,1.5,.28),s=8;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(-.08);ctx.strokeStyle='rgba(15,15,15,.68)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-s,.35*s);ctx.lineTo(s,0);ctx.lineTo(-s,-.35*s);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(-s*.2,-s*.5);ctx.lineTo(-s*.2,s*.5);ctx.stroke();ctx.restore();}
  function draw(){raf=0;ctx.clearRect(0,0,width,height);ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);drawTime();drawFields();drawWorks();drawShip();updateLabels();}
  function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
  function resize(){const r=root.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);schedule();}
  const labels=[];
  function makeLabels(){layer.innerHTML='';labels.length=0;fields.forEach(f=>{const el=document.createElement('button');el.type='button';el.className='archipelago-label archipelago-label--island';el.innerHTML=`<strong>${f.label}</strong><span>${f.sub}</span>`;el.addEventListener('click',()=>showTip({label:f.label,year:(f.start<-4?'幼少期〜現在':f.start<-2?'中学生頃〜現在':f.start<.5?'大学頃〜現在':f.start<3?'修士2年頃〜現在':'博士課程〜現在'),tags:f.sub},el));layer.appendChild(el);labels.push({kind:'field',data:f,el});});works.forEach(w=>{const el=document.createElement(w.href?'a':'button');if(w.href)el.href=w.href;else el.type='button';el.className='work-ribbon-hit';el.style.setProperty('--work-color',w.color);el.setAttribute('aria-label',`${w.label} ${w.year}`);el.addEventListener('mouseenter',()=>showTip(w,el));el.addEventListener('mouseleave',hideTip);el.addEventListener('focus',()=>showTip(w,el));el.addEventListener('blur',hideTip);if(!w.href)el.addEventListener('click',()=>showTip(w,el));layer.appendChild(el);labels.push({kind:'work',data:w,el});});}
  function updateLabels(){labels.forEach(o=>{if(o.kind==='field'){const x=Math.min(o.data.start+.38,o.data.end),p=project(x,centerY(o.data,x),.09);o.el.style.left=(p.x+7)+'px';o.el.style.top=(p.y-7)+'px';o.el.style.opacity=(p.x>-80&&p.x<width+80&&p.y>-50&&p.y<height+50)?'1':'0';}else{const a=project(o.data.x1,o.data.y,.15),b=project(o.data.x2,o.data.y,.15),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;o.el.style.left=cx+'px';o.el.style.top=cy+'px';o.el.style.width=Math.max(24,Math.hypot(b.x-a.x,b.y-a.y)+12)+'px';o.el.style.transform=`translate(-50%,-50%) rotate(${Math.atan2(b.y-a.y,b.x-a.x)}rad)`;o.el.style.opacity=(cx>-80&&cx<width+80&&cy>-50&&cy<height+50)?'1':'0';}});}
  function showTip(d,el){tooltip.innerHTML=`<strong>${d.label}</strong><span>${d.year}<br>${d.tags}${d.href?'<br>CLICK TO OPEN WORK':''}</span>`;tooltip.hidden=false;const r=el.getBoundingClientRect(),rr=root.getBoundingClientRect();let x=r.left-rr.left+r.width*.5+12,y=r.top-rr.top+18;const tw=260;if(x+tw>width-12)x=Math.max(12,x-tw-24);if(y+100>height)y=Math.max(12,height-115);tooltip.style.left=x+'px';tooltip.style.top=y+'px';}
  function hideTip(){tooltip.hidden=true} function reset(){Object.assign(state,initial);hideTip();schedule();}
  root.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;state.dragging=true;state.px=e.clientX;state.py=e.clientY;root.classList.add('is-dragging');root.setPointerCapture?.(e.pointerId)});
  root.addEventListener('pointermove',e=>{if(!state.dragging)return;const dx=e.clientX-state.px,dy=e.clientY-state.py;state.px=e.clientX;state.py=e.clientY;state.rotY=Math.max(-.3,Math.min(.3,state.rotY+dx*.0025));state.rotX=Math.max(-.25,Math.min(.1,state.rotX+dy*.0025));schedule();});
  const end=()=>{state.dragging=false;root.classList.remove('is-dragging')};root.addEventListener('pointerup',end);root.addEventListener('pointercancel',end);root.addEventListener('wheel',e=>{e.preventDefault();state.zoom=Math.max(.86,Math.min(1.25,state.zoom*Math.exp(-e.deltaY*.00045)));schedule()},{passive:false});root.addEventListener('dblclick',reset);resetButton?.addEventListener('click',reset);
  new ResizeObserver(resize).observe(root);makeLabels();resize();
})();
