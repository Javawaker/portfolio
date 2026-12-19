'use strict';
// Отдельная схема с процедурным рельефом. Все расстояния заданы в километрах.
window.createTorusView = function createTorusView(dialog, gallery){
 const tabs=document.createElement('div'),lab=document.createElement('div');
 tabs.className='torus-switch';
 tabs.setAttribute('role','group');
 tabs.setAttribute('aria-label','Вид проекта');
 gallery.id='landscapes';
 tabs.innerHTML='<button aria-controls="torus-lab" aria-pressed="true"><svg class="ic" aria-hidden="true"><use href="#cube"/></svg>3D-модель</button>'+
   '<button aria-controls="landscapes" aria-pressed="false">Галерея · '+gallery.querySelectorAll('.thumbs button').length+'</button>';
 lab.className='torus-lab';lab.id='torus-lab';lab.hidden=true;
 lab.innerHTML=`
 <div class="torus-panel">
  <div class="torus-stage">
   <canvas tabindex="0" role="img" aria-label="Разрез тора с траекторией самолета. Поворачивайте мышью, пальцем или клавишами со стрелками."></canvas>
   <div class="readout">Длина маршрута &nbsp;<b></b></div>
   <button type="button" class="reset-view" title="Сбросить настройки" aria-label="Сбросить настройки"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8.25 8.25 0 1 1 1 7M4 4v6h6"/></svg></button>
   <div class="orbit-hint">Перетащите, чтобы повернуть</div>
  </div>
  <div class="flight-controls">
   <div class="paths">
    <div role="group" aria-label="Маршрут полета" class="path-switch">
     <button aria-pressed="true">Вдоль кольца</button>
     <button aria-pressed="false">Поперек трубы</button>
    </div>
    <div class="fly"><button></button></div>
   </div>
   <div class="radius-pair">
    <label for="ring"><span>Радиус кольца <output for="ring"></output></span><input type="range" min="3" max="12" value="5" step="0.1" id="ring"></label>
    <label for="pipe"><span>Радиус трубы <output for="pipe"></output></span><input type="range" min="0.7" max="2.4" value="1.6" step="0.1" id="pipe"></label>
   </div>
  </div>
 </div>
 <p class="note">На схеме самолет летит на постоянной высоте. <strong>Оранжевая стрелка</strong> показывает, куда направлена сила тяжести. Выберите полет поперек трубы и проследите, как меняется направление «вниз» за полкруга.</p>`;
 gallery.before(tabs);gallery.after(lab);
 const [model,photos]=tabs.children,find=s=>lab.querySelector(s);
 const canvas=find('canvas'), screen=canvas.getContext('2d');
 if(!screen){tabs.remove();lab.remove();return}
 const surface=document.createElement('canvas'),ctx=surface.getContext('2d');
 const ring=find('#ring'),pipe=find('#pipe'),play=find('.fly button');
 const [along,across]=find('.path-switch').children;
 const {PI,sin,cos,min,max,round}=Math,T=2*PI;
 const clamp=(n,lo,hi)=>max(lo,min(hi,n));
 const km=n=>n.toFixed(1).replace('.',',')+' км';
 const prefersStill=matchMedia('(prefers-reduced-motion: reduce)');
 let A=5,B=1.6,yaw=0,tilt=.54,transverse=false,angle=0;
 let width=0,height=0,scale=1,pixel=1,dirty=true,cycle=0,last=0;
 let visible=false,playing=false,disposed=false,drag=null,intersect=true;
 let relief=null;
 // Parametric surface. The two independent angles wrap at a full turn.
 function project(u,v,r=B){
  const d=A+r*cos(v),x=d*cos(u+yaw),y=d*sin(u+yaw),z=r*sin(v);
  return [width*(transverse?.258:.5)+scale*x,height*.51-scale*(y*sin(tilt)+z*cos(tilt)),z*sin(tilt)-y*cos(tilt)]
 }
 // One periodic height field, shared by every shape.
 const cols=288,rows=54;
 function makeRelief(){
  const mesh=[];
  for(let i=0;i<cols;i++){
   const u=T*i/cols;
   for(let j=0;j<=rows;j++){
    const v=-PI+PI*j/rows;
    const a=3*u+.74*sin(2*v-2*u),b=2*v+.79*cos(u*4+v);
    const h=.37*cos(a+b)+.24*sin(b-5*u)+.18*sin(8*u+.67*b+1.6*cos(6*u+v))
      +.105*cos(12*u+v*5)+.07*sin(29*u-7*v)+.047*cos(43*u+15*v)
      +.025*sin(103*u-42*v)-.085;
    mesh.push({u,v,h,f:1-.23*max(h,0)});
   }
  }
  return mesh;
 }
 function pigment(h,light){
  const palette=h<-.4?[11,63,92]:h<-.26?[17,81,118]:h<-.16?[23,102,137]:
   h<-.08?[31,126,146]:h<-.025?[85,171,171]:h<.023?[220,199,142]:
   h<.14?[141,168,104]:h<.24?[86,146,101]:h<.37?[46,113,88]:
   h<.46?[74,113,91]:h<.54?[134,146,137]:h<.6?[205,206,188]:[239,242,219];
  return palette.map(v=>clamp(round(v*light),0,255));
 }
 // Depth buffer for the open lower half of the torus. This only runs
 // when the camera or the geometry changes, never on a flight tick.
 function terrain(){
  if(!relief)relief=makeRelief();
  const pixels=ctx.createImageData(width,height),img=pixels.data;
  const depth=new Float32Array(width*height);depth.fill(-Infinity);
  const pts=relief.map(p=>project(p.u,p.v,p.f*B));
  function face(i,j,k){
   const [x,y,z]=pts[i],[x1,y1,z1]=pts[j],[x2,y2,z2]=pts[k];
   const dx1=x1-x,dy1=y1-y,dx2=x2-x,dy2=y2-y;
   const det=dx1*dy2-dx2*dy1;
   if(det<.001)return;
   const a=relief[i],b=relief[j],c=relief[k],h=(a.h+b.h+c.h)/3;
   const side=sin(a.v)*sin(tilt)-cos(a.v)*sin(a.u+yaw)*cos(tilt);
   const detail=h<0?.015:.09;
   const light=clamp(.94-side*.13+detail*((b.h-a.h)*3+(c.h-a.h)*4)+.065*cos(a.u+yaw+1),.57,1.25);
   const [r,g,blue]=pigment(h,light);
   const x0=max(0,Math.ceil(min(x,x1,x2))),xn=min(width-1,Math.floor(max(x,x1,x2)));
   const y0=max(0,Math.ceil(min(y,y1,y2))),yn=min(height-1,Math.floor(max(y,y1,y2)));
   const ux=dy2/det,vx=-dy1/det,uy=-dx2/det,vy=dx1/det;
   for(let py=y0;py<=yn;py++){
    let u=(x0-x)*ux+(py-y)*uy,v=(x0-x)*vx+(py-y)*vy;
    for(let px=x0,idx=py*width+px;px<=xn;px++,idx++,u+=ux,v+=vx){
     if(u<-.00001||v<-.00001||u+v>1.00001)continue;
     const near=z+(z1-z)*u+(z2-z)*v;
     if(near<=depth[idx])continue;
     depth[idx]=near;
     const p=idx*4;
     img[p]=r;img[p+1]=g;img[p+2]=blue;img[p+3]=255;
    }
   }
  }
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const a=i*(rows+1)+j,b=((i+1)%cols)*(rows+1)+j;
   face(a,b,a+1);face(a+1,b,b+1);
  }
  ctx.putImageData(pixels,0,0);
 }
 function curve(g,point,steps,color,size){
  g.beginPath();
  for(let i=0;i<=steps;i++){const [x,y]=point(T*i/steps);if(i)g.lineTo(x,y);else g.moveTo(x,y)}
  g.strokeStyle=color;g.lineWidth=size*pixel;g.stroke();
 }
 const section=-.40;
 const flight=t=>transverse?inset(t,.66):project(t-2.25,-PI/2,B*.66);
 function drawBase(){
  dirty=false;
  const sy=A*sin(tilt)+B;
  scale=min(width*(transverse?.233:.46)/(A+B),(height-57*pixel)*.475/sy);
  terrain();
  for(let i=0;i<36;i++){
   curve(ctx,t=>project(i*T/36,t),72,'rgba(215,251,244,.23)',.75);
  }
  for(let j=0;j<12;j++){
   const edge=j===0||j===6;
   curve(ctx,u=>project(u,T*j/12),168,edge?'#95d4cdad':'#d7f4ed34',edge?1.1:.7);
  }
  if(transverse)drawSection();
  curve(ctx,flight,160,'#091c27ac',4.5);
  ctx.setLineDash([6*pixel,4*pixel]);curve(ctx,flight,160,'#fff2bf',2.2);ctx.setLineDash([]);
 }
 function zoom(){return min(width*.209,(height-60*pixel)*.46)*(.85+.15*B/2.4)}
 function inset(t,dist=1){
  const r=zoom()*dist;
  return [width*.765+r*sin(t),height*.51+r*cos(t)];
 }
 function drawSection(){
  const [x,y]=inset(0,0),r=zoom(),s=r/150;
  const [cx,cy]=project(section,0,0);
  ctx.strokeStyle='#ffcb9c9e';ctx.lineWidth=pixel;
  ctx.setLineDash([4*pixel,4*pixel]);
  for(const sign of [-1,1]){
   ctx.beginPath();ctx.moveTo(cx,cy+sign*scale*B);ctx.lineTo(x, y+sign*r);ctx.stroke();
  }
  ctx.setLineDash([]);
  curve(ctx,t=>project(section,t),96,'#ffb48c',1.4);
  curve(ctx,t=>project(section,t,B*.66),60,'#fbedd9',1);
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const atmo=ctx.createRadialGradient(0,0,30,0,0,150);
  atmo.addColorStop(0,'#1a415c');atmo.addColorStop(.59,'#295f80');atmo.addColorStop(1,'#93c4c6');
  ctx.beginPath();ctx.arc(0,0,150,0,T);ctx.fillStyle=atmo;ctx.fill();
  ctx.save();ctx.clip();
  // A skyline on the inner rim makes the changing vertical visible.
  for(let i=0;i<82;i++){
   ctx.save();const t=T*i/82;
   ctx.rotate(t);ctx.translate(0,146);
   const land=sin(4*t)+.64*cos(7*t);
   if(land>.1){
    const high=6+round(17*(.5+.5*cos(i*27))*min(1,land));
    ctx.fillStyle=i%3?'#1a4152':'#325b65';ctx.fillRect(-6,-high,12,high+5);
    ctx.fillStyle='#ffda91';
    for(let j=4;j<high-1;j+=5){ctx.fillRect(-3,-j,2.1,2.5);if(i%2)ctx.fillRect(1,-j,2.1,2.5)}
   }else if(land<-.64){
    ctx.fillStyle=i%2?'#4c866a':'#387760';
    ctx.beginPath();ctx.moveTo(-11,0);ctx.lineTo(0,land*11);ctx.lineTo(12,0);ctx.fill();
   }
   ctx.restore();
  }
  ctx.restore();
  ctx.lineWidth=8;ctx.strokeStyle='#98c18b';ctx.beginPath();ctx.arc(0,0,147,0,T);ctx.stroke();
  ctx.lineWidth=2;ctx.strokeStyle='#fee5b9';ctx.beginPath();ctx.arc(0,0,151,0,T);ctx.stroke();
  ctx.restore();
 }
 const plane=new Path2D('M16 0 Q15 -2 10 -2 L4 -2.3 -2 -13 -5 -13 -2 -2.2 -10 -1.65 -13 -5 -15 -5 -14 0 -15 5 -13 5 -10 1.65 -2 2.2 -5 13 -2 13 4 2.3 10 2 Q15 2 16 0Z');
 function drawPlane(){
  if(transverse){const [tx,ty]=project(section,angle-PI/2,B*.66);screen.beginPath();screen.arc(tx,ty,3.8*pixel,0,T);screen.fillStyle='#ff7730';screen.fill();screen.strokeStyle='#fff4c9';screen.lineWidth=1.3*pixel;screen.stroke()}
  const [x,y]=flight(angle),front=flight(angle+.01),back=flight(angle-.01);
  const [gx,gy]=transverse?inset(angle):project(angle-2.25,-PI/2);
  const heading=Math.atan2(front[1]-back[1],front[0]-back[0]);
  const s=pixel*clamp(width/pixel/510,.78,1.08);
  const outward=Math.atan2(gy-y,gx-x);
  const arrowLength=transverse?clamp(.3*zoom()/s,20,45):clamp(Math.hypot(gx-x,gy-y)/s+8,26,43);
  screen.save();screen.translate(x,y);
  screen.save();screen.rotate(outward);screen.scale(s,s);
  screen.beginPath();screen.moveTo(6,0);screen.lineTo(arrowLength,0);
  screen.lineTo(arrowLength-6,4);screen.moveTo(arrowLength,0);screen.lineTo(arrowLength-6,-4);
  screen.lineJoin='round';screen.lineCap='round';screen.lineWidth=5;screen.strokeStyle='#302018b0';screen.stroke();
  screen.lineWidth=3;screen.strokeStyle='#ff793c';screen.stroke();screen.restore();
  screen.rotate(heading);screen.scale(s,s);
  screen.lineWidth=3;screen.lineJoin='round';screen.strokeStyle='#0c2431';
  screen.stroke(plane);screen.fillStyle='#fffcf0';screen.fill(plane);
  screen.fillStyle='#ff6326';screen.fillRect(-3,-1.7,12,3.4);screen.restore();
 }
 function tick(t){
  cycle=0;
  if(!visible||disposed||!intersect||document.hidden)return;
  if(dirty)drawBase();
  if(playing&&last)angle=(angle+T*min(70,t-last)/(transverse?11500:19000))%T;
  last=t;
  screen.clearRect(0,0,width,height);screen.drawImage(surface,0,0);drawPlane();
  if(playing)cycle=requestAnimationFrame(tick);
 }
 function invalidate(){
  dirty=true;
  if(visible&&!disposed&&!cycle)cycle=requestAnimationFrame(tick);
 }
 function resize(){
  if(!visible||!canvas.clientWidth)return;
  pixel=clamp(devicePixelRatio||1,1.35,2);
  width=canvas.width=surface.width=round(canvas.clientWidth*pixel);
  height=canvas.height=surface.height=round(canvas.clientHeight*pixel);
  invalidate();
 }
 function sync(){
  A=Number(ring.value);B=Number(pipe.value);
  for(const knob of [ring,pipe]){
   const value=km(Number(knob.value));
   knob.previousElementSibling.querySelector('output').textContent=value;
   knob.setAttribute('aria-valuetext',value);
  }
  find('.readout b').textContent=km(T*(transverse?B*.66:A));
  along.setAttribute('aria-pressed',String(!transverse));
  across.setAttribute('aria-pressed',String(transverse));
  invalidate();
 }
 function setPlaying(value){
  playing=value;last=0;
  const label=playing?'Пауза':'Полет';
  play.setAttribute('aria-label',playing?'Приостановить полет':'Запустить полет');
  play.innerHTML='<svg class="ic" aria-hidden="true" viewBox="0 0 24 24">'+
    (playing?'<path stroke-width="4" d="M7 4v16M17 4v16"/>':'<use href="#play"/>')+'</svg><span>'+label+'</span>';
  if(!cycle&&visible)cycle=requestAnimationFrame(tick);
 }
 function switchMode(value,initial=false){
  if(visible===value)return;
  visible=value;lab.hidden=!visible;gallery.hidden=visible;
  photos.setAttribute('aria-pressed',String(!visible));model.setAttribute('aria-pressed',String(visible));
  if(visible){resize();setPlaying(!prefersStill.matches)}
  else{setPlaying(false);cancelAnimationFrame(cycle);cycle=0}
  if(initial)return;
  const top=tabs.getBoundingClientRect().top,bar=dialog.querySelector('.bar').getBoundingClientRect().bottom+12;
  if(top<bar||top+tabs.clientHeight+(visible?lab:gallery).offsetHeight>dialog.getBoundingClientRect().bottom)
   dialog.scrollTop+=top-bar;
 }
 function switchPath(value){
  if(value===transverse)return;
  transverse=value;angle=0;
  if(transverse){yaw=0;tilt=.42}
  sync();
 }
 function turn(x,y){yaw=(yaw+x)%T;tilt=clamp(tilt+y,.12,1.45);invalidate()}
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];
 };
 canvas.onpointermove=e=>{
  if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
  turn((e.clientX-drag[0])*.009,(e.clientY-drag[1])*.007);drag=[e.clientX,e.clientY];
 };
 canvas.onlostpointercapture=()=>{drag=null};
 canvas.onkeydown=e=>{
  const delta={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[e.key];
  if(delta){turn(...delta);e.preventDefault()}
 };
 play.onclick=()=>setPlaying(!playing);
 find('.reset-view').onclick=()=>{
  ring.value=ring.defaultValue;pipe.value=pipe.defaultValue;
  yaw=angle=0;tilt=.54;transverse=false;sync();
 };
 ring.oninput=pipe.oninput=sync;
 photos.onclick=()=>switchMode(false);model.onclick=()=>switchMode(true);
 across.onclick=()=>switchPath(true);along.onclick=()=>switchPath(false);
 const observer=new ResizeObserver(resize);observer.observe(canvas);
 const wake=()=>{last=0;invalidate()};
 const onScreen=new IntersectionObserver(([entry])=>{intersect=entry.isIntersecting;if(intersect)wake()});
 onScreen.observe(canvas);
 document.addEventListener('visibilitychange',wake);
 sync();switchMode(true,true);
 return {visible:()=>visible,dispose(){
  disposed=true;cancelAnimationFrame(cycle);observer.disconnect();onScreen.disconnect();
  document.removeEventListener('visibilitychange',wake);
 }};
};
