/* Рельефный трилистник. Замкнутая сетка с бегущей волной и двумя упругими модами. */
(() => {
 'use strict';
 const home = document.querySelector('.object');
 if (!home || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
 const {PI, sin, cos, hypot, min, max, exp} = Math;
 const clamp = (x, a, b) => min(b, max(a, x));
 const unit = v => {const l = hypot(...v); return v.map(x => x/l)};
 const cross = ([x,y,z],[a,b,c]) => [y*c-z*b, z*a-x*c, x*b-y*a];
 const count = 228, step = 2*PI/count;
 // Та же кривая, фаза и проекция, что в исходной сцене Blender.
 function point(t) {
  const x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t), z = -1.1*sin(3*t);
  const a = x*cos(.35)-y*sin(.35), b = x*sin(.35)+y*cos(.35);
  const c = z*cos(.34)-a*sin(.34);
  return [a*cos(.34)+z*sin(.34), b*cos(.24)-c*sin(.24), b*sin(.24)+c*cos(.24)];
 }
 const centers = Array.from({length:count}, (_,i) => point(i*step));
 const radii = centers.map((_,i) => .769*(1+.035*sin(6*i*step+.6)));
 function geometry(gl) {
  const sides = lean ? 16 : size<320 ? 18 : 26, bevel = .018, half = .0485;
  // (отступ от края, положение по оси, нормаль скругления, яркость у основания)
  const profile = [
   [.166,-half,-PI/2,-1], [bevel,-half,-PI/2,.67],
   [0,-half+bevel,0,1],
   [0,half-bevel,0,1],
   [bevel,half,PI/2,.67], [.166,half,PI/2,-1]
  ];
  for (const row of profile) row.push(cos(row[2]),sin(row[2]));
  const rows = profile.length, total = count*sides*rows;
  // Атрибуты нормалей и материала умещаются в 8 бит каждый.
  const data = new ArrayBuffer(total*28), pos = new Float32Array(data);
  const attr = new Int8Array(data), triangles = new Uint16Array(total*6);
  let at = 0;
  for (let i=0;i<count;i++) {
   const c = centers[i], r = radii[i], t = i*step;
   const before = point(t-.0001), after = point(t+.0001);
   const velocity = after.map((v,k) => (v-before[k])/.0002);
   const tangent = unit(velocity);
   const acceleration = after.map((v,k) => (v+before[k]-2*c[k])/1e-8);
   // Угловая скорость локального сечения вдоль кривой.
   const speed = hypot(...velocity);
   const omega = cross(tangent,acceleration).map(w => w/speed);
   const phaseX = Math.round(127*sin(t)), phaseY = Math.round(127*cos(t));
   const u = unit(cross(tangent,[0,0,1])), v = cross(tangent,u);
   const dark = (i>=16 && i<=43) || (i>=117 && i<145) || (i>=207 && i<216);
   const material = [19,21,138,140,211].includes(i) ? 127 : dark ? 0 : -127;
   for (let j=0;j<sides;j++) {
    const b = 2*PI*j/sides, normal = u.map((val,k) => val*cos(b)+v[k]*sin(b));
    const x = c[0]+r*normal[0], y = c[1]+r*normal[1], z = c[2]+r*normal[2];
    // Дальние витки затеняют поверхность. Считаем один раз при построении.
    let occlusion = 0;
    for (let a=9; a<count-8; a+=3) {
     const q = centers[(i+a)%count], dx = q[0]-x, dy = q[1]-y, dz = q[2]-z;
     const facing = normal[0]*dx+normal[1]*dy+normal[2]*dz;
     if (facing <= -.4) continue;
     const d2 = dx*dx+dy*dy+dz*dz;
     occlusion += (facing+.4)/((d2+.18)*(d2+.18));
    }
    const drift = cross(omega,normal);
    const ao = .32+.68*exp(-.58*occlusion);
    for (let h=0;h<rows;h++) {
     const [inset,offset,,light,across,along] = profile[h];
     const idx = (i*rows+h)*sides+j, p = idx*7, k = idx*28+12;
     for (let n=0;n<3;n++) {
      pos[p+n] = c[n]+tangent[n]*offset+normal[n]*(r-inset);
      attr[k+n] = Math.round(127*(normal[n]*across+tangent[n]*along));
      attr[k+4+n] = Math.round(127*normal[n]*ao);
      attr[k+8+n] = Math.round(127*(velocity[n]+drift[n]*(r-inset))/10);
      attr[k+12+n] = Math.round(127*omega[n]/6);
     }
     attr[k+11]=phaseX; attr[k+15]=phaseY;
     attr[k+3] = material; attr[k+7] = Math.round(127*light);
     const right = j+1===sides ? idx+1-sides : idx+1;
     const above = (idx+sides)%total, next = (right+sides)%total;
     triangles[at++]=idx; triangles[at++]=right; triangles[at++]=above;
     triangles[at++]=above; triangles[at++]=right; triangles[at++]=next;
    }
   }
  }
  gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(data),gl.STATIC_DRAW);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,triangles,gl.STATIC_DRAW);
  gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);
  for(let i=1;i<5;i++) gl.vertexAttribPointer(i,4,gl.BYTE,true,28,8+4*i);
  for(let i=0;i<5;i++) gl.enableVertexAttribArray(i);
  return triangles.length;
 }
 const vert = `
 attribute vec3 position;
 attribute vec4 surface, radial, flow, spin;
 uniform vec4 wave;
 uniform mat3 rotation;
 uniform vec4 projection;
 varying mediump vec4 face, tube;
 void main(){
  // Координаты соседних пластин идут по замкнутой кривой без разрыва на стыке.
  vec2 phase=normalize(vec2(flow.w,spin.w));
  vec2 second=vec2(2.*phase.x*phase.y,phase.y*phase.y-phase.x*phase.x);
  vec2 third=vec2(dot(phase,second.yx),phase.y*second.y-phase.x*second.x);
  float slide=dot(third,wave.xy);
  float swell=third.y*wave.x-third.x*wave.y;
  vec3 turn=.12*slide*spin.xyz;
  vec3 shift=.20*slide*flow.xyz-.037*swell*normalize(radial.xyz);
  // Смещение вдоль оси, уплотнение пластин и упругий изгиб всего витка.
  vec2 bend=second*wave.zw;
  shift+=vec3(bend,.45*(second.y*wave.z-second.x*wave.w));
  vec3 p=rotation*(position+shift);
  gl_Position=vec4((p.xy-projection.xy)*projection.zw,-p.z*.17,1.);
  face=vec4(rotation*(surface.xyz+cross(turn,surface.xyz)),surface.w);
  tube=vec4(rotation*(radial.xyz+cross(turn,radial.xyz)),radial.w);
 }`;
 const frag = `
 precision mediump float;
 varying vec4 face, tube;
 float box(vec3 r,vec3 axis,vec3 across,vec2 size){
  vec2 p=abs(vec2(dot(r,across),dot(r,cross(axis,across))));
  vec2 w=1.-smoothstep(size*.24,size,p);
  return w.x*w.y*max(0.,dot(r,axis));
 }
 void main(){
  vec3 n=normalize(face.xyz);
  float ao=length(tube.xyz);
  vec3 radial=tube.xyz/ao;
  float lip=max(0.,tube.w);
  float groove=smoothstep(-1.,.72,tube.w);
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  vec3 light=vec3(-.44,.52,.73);
  float key=max(0.,dot(radial,light));
  float fill=max(0.,dot(radial,vec3(.69,-.21,.69)));
  float rim=max(0.,dot(radial,vec3(.59,.75,-.29)));
  float side=max(0.,dot(radial,vec3(-.79,-.56,.25)));
  float brightness=(.46+.68*key+.38*fill+.64*rim+.47*side)
    *(.83+.17*max(0.,dot(n,light)))*ao;
  float metal=step(-.5,face.w), silver=step(.5,face.w);
  vec3 base=mix(vec3(1.13,.124,.026),vec3(.008,.012,.018),metal);
  base=mix(base,vec3(.35,.39,.45),silver);
  base*=mix(.016,1.,groove)*(.25+.75*lip);
  vec3 col=base*brightness;
  // Студийные отражения с разной шириной на лаке, графите и алюминии.
  float soft=box(r,light,vec3(.76,.65,0.),vec2(.39,.75));
  float strip=box(r,vec3(.69,-.21,.69),vec3(.707,0.,-.707),vec2(.19,.62));
  float top=box(r,vec3(.59,.75,-.29),vec3(.785,-.62,0.),vec2(.82,.55));
  float warm=box(r,vec3(-.79,-.56,.25),vec3(.58,-.815,0.),vec2(.33,.9));
  float f=1.-max(0.,n.z); f=f*f*f;
  vec3 spec=vec3(1.,.95,.88)*soft+vec3(.72,.86,1.)*strip+
     vec3(1.,.92,.84)*top*1.25+vec3(1.,.47,.26)*warm*.86;
  spec+=vec3(.13,.15,.18)*(.35+.65*r.y)*max(0.,r.y);
  vec3 sheen=vec3(1.,.92,.88)*pow(max(0.,dot(radial,normalize(vec3(-.44,.52,1.73)))),48.)*.24
     +vec3(.8,.89,1.)*pow(max(0.,dot(radial,normalize(vec3(.69,-.21,1.69)))),70.)*.32;
  float edge=smoothstep(.72,.99,lip)*(1.-max(0.,dot(n,radial)));
  col+=(spec*(.52-.26*metal+silver*.36+f)+sheen*(.52+.28*metal)+
     vec3(.50,.46,.43)*edge*(.15+key+rim+fill)*(.83-.59*metal))*lip*ao*ao;
  col+=vec3(.04,.045,.052)*f*lip*ao;
  col+=vec3(.05,.021,.014)*max(0.,-tube.w)*ao*(1.-metal*.9);
  vec3 rgb=sqrt(max(col,vec3(0.)));
  rgb=min(rgb,vec3(.76))+.24*(1.-exp(-4.1667*max(rgb-.76,vec3(0.))));
  gl_FragColor=vec4(rgb,1.);
 }`;
 function renderer(gl) {
  const program=gl.createProgram();
  function shader(type,src) {
   const s=gl.createShader(type);
   gl.shaderSource(s,src); gl.compileShader(s);
   gl.attachShader(program,s); gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,vert); shader(gl.FRAGMENT_SHADER,frag);
  ['position','surface','radial','flow','spin'].forEach((a,i)=>gl.bindAttribLocation(program,i,a));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error('WebGL shader');
  gl.useProgram(program);
  const rot=gl.getUniformLocation(program,'rotation'), proj=gl.getUniformLocation(program,'projection');
  const wave=gl.getUniformLocation(program,'wave');
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  let lightMesh=lean, indices=geometry(gl);
  // Неблокирующая оценка первых кадров. После калибровки запросов больше нет.
  const timer = !lean && gl.getExtension('EXT_disjoint_timer_query');
  let sample=null, samples=0, heavy=0;
  function calibrate(){
   if (!timer || samples>=8) return false;
   if (sample) {
    if (!timer.getQueryObjectEXT(sample,timer.QUERY_RESULT_AVAILABLE_EXT)) return false;
    const ms=timer.getQueryObjectEXT(sample,timer.QUERY_RESULT_EXT)/1e6;
    if (!gl.getParameter(timer.GPU_DISJOINT_EXT) && ms>6) heavy++;
    timer.deleteQueryEXT(sample); sample=null;
    if (heavy>=4) lean=true;
    samples++;
   }
   if (lean || samples>=8) {samples=8;return false}
   sample=timer.createQueryEXT();
   if (!sample) {samples=8;return false}
   timer.beginQueryEXT(timer.TIME_ELAPSED_EXT,sample);
   return true;
  }
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
  gl.clearColor(0,0,0,0);
  return function render(yaw,pitch,w0,w1,bx,by) {
   const a=cos(yaw), b=sin(yaw), c=cos(pitch), d=sin(pitch);
   const matrix=[a, b*d, -b*c, 0, c, d, b, -a*d, a*c];
   let x0=10, y0=10, x1=-10, y1=-10;
   for(let i=0;i<count;i++) {
    const q=centers[i], r=radii[i];
    const x=q[0]*a+q[2]*b, y=q[0]*b*d+q[1]*c-q[2]*a*d;
    x0=min(x0,x-r); x1=max(x1,x+r); y0=min(y0,y-r); y1=max(y1,y+r);
   }
   const w=gl.canvas.width, h=gl.canvas.height;
   const unit=.939*min(w/max(6.6,x1-x0),h/max(6.35,y1-y0));
   gl.viewport(0,0,w,h);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniformMatrix3fv(rot,false,matrix);
   gl.uniform4f(wave,w0,w1,bx,by);
   gl.uniform4f(proj,(x0+x1)/2,(y0+y1)/2,2*unit/w,2*unit/h);
   if(lean && !lightMesh) {indices=geometry(gl);lightMesh=true}
   const measure=calibrate();
   gl.drawElements(gl.TRIANGLES,indices,gl.UNSIGNED_SHORT,0);
   if(measure) timer.endQueryEXT(timer.TIME_ELAPSED_EXT);
  };
 }

 const canvas=document.createElement('canvas'), figure=home.parentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const detail=document.getElementById('detail');
 const poster=home.querySelector('img');
 canvas.setAttribute('aria-hidden','true');
 let gl, draw, active=false, inSight=false, unavailable=false;
 let size=0,frame=0,last=0,coast=false,returning=false,hold=0,drag=null;
 let yaw=0,pitch=0,vx=0,vy=0,targetX=0,targetY=0;
 let orbit=0,phase=0,flexX=0,flexY=0,speedX=0,speedY=0;
 let lean=navigator.connection?.saveData===true,late=0,previous=0;
 const angle=x=>Math.atan2(sin(x),cos(x));
 // Две затухающие пружины на всю петлю. Шаг не зависит от частоты кадров.
 function push(x,y) {
  if(reduced.matches) return;
  speedX=clamp(speedX+x,-2.5,2.5);
  speedY=clamp(speedY+y,-2.5,2.5);
 }
 function flex(dt) {
  const steps=Math.ceil(dt*120), h=dt/steps;
  const forceX=4.8*sin(phase*2), forceY=4.4*cos(phase*2.5);
  for(let i=0;i<steps;i++){
   speedX+=(forceX-165*flexX-7.5*speedX)*h;
   speedY+=(forceY-211*flexY-8.5*speedY)*h;
   flexX+=speedX*h;
   flexY+=speedY*h;
  }
 }
 function paint() {
  const w=Math.round(lean ? min(556,size*min(1.7,devicePixelRatio)) : min(910,size*clamp(devicePixelRatio,1.35,2.3)));
  if(canvas.width!==w) {
   canvas.width=w; canvas.height=Math.round(w*940/1140);
  }
  if(reduced.matches) draw(yaw,pitch,0,0,0,0);
  else {
   const limit=.12/max(.12,hypot(flexX,flexY));
   draw(yaw+.178*sin(orbit),pitch+.102*sin(orbit*1.5),cos(phase),-sin(phase),flexX*limit,flexY*limit);
  }
 }
 function schedule(){
  if (active && draw && !frame) frame=requestAnimationFrame(tick);
 }
 function stop(){
  cancelAnimationFrame(frame);
  frame=0; last=previous=0;
 }
 function settle(){
  vx=vy=0; coast=false;
  hold=reduced.matches?0:.82;
  returning=true;
 }
 function tick(now){
  frame=0;
  if (!active||!draw) return;
  const auto=!reduced.matches;
  const gap=last?now-last:16;
  // Пропуски считаются по реальным тактам браузера, без намеренно пропущенных кадров.
  if (!lean && previous) {
   late=now-previous>30 ? late+1 : max(0,late-.16);
   if (late>=5) lean=true;
  }
  previous=now;
  const moving=drag||coast||(!hold && (Math.abs(targetX-yaw)+Math.abs(targetY-pitch)>.005));
  const interval=moving ? (lean ? 31 : 14) : (lean ? 80 : 48);
  if (last && gap<interval) {schedule();return}
  last=now;
  const dt=clamp(gap,2,110)*.001;
  if(auto) {
   phase=(phase+dt*1.47)%(4*PI);
   if (!drag && !coast && !hold) orbit=(orbit+dt*.54)%(4*PI);
   flex(dt);
   if(!drag && coast) {
    const decay=exp(-4.6*dt);
    yaw=angle(yaw+vx*(1-decay)/4.6);
    pitch=angle(pitch+vy*(1-decay)/4.6);
    vx*=decay; vy*=decay;
    if(hypot(vx,vy)<.06) settle();
   } else if(hold>0) hold=max(0,hold-dt);
   else if(!drag) {
    const dx=angle(targetX-yaw),dy=angle(targetY-pitch);
    const k=1-exp(-(returning?4.8:12)*dt);
    if (hypot(dx,dy)>.0015) {
     yaw=angle(yaw+dx*k); pitch=angle(pitch+dy*k);
    } else {yaw=targetX;pitch=targetY;returning=false}
   }
  }
  paint();
  if (auto) schedule(); else last=0;
 }
 function enhance(){
  try {
   const options={alpha:true,antialias:true,stencil:false,powerPreference:'low-power'};
   gl=canvas.getContext('webgl',options);
   if (!gl) return false;
   draw=renderer(gl);
   paint();
   if (gl.isContextLost()) return false;
  } catch {return false}
  home.append(canvas);
  home.classList.add('interactive');
  home.tabIndex=0;
  home.setAttribute('role','button');
  home.setAttribute('aria-label','Повернуть узел-трилистник. Перетаскивайте мышью или пальцем. Стрелки поворачивают модель, Home возвращает исходный вид.');
  return true;
 }
 function suspend(){
  stop();
  const id=drag?.id;
  if (id!=null && home.hasPointerCapture(id)) home.releasePointerCapture(id);
  drag=null; hold=vx=vy=targetX=targetY=0;
  speedX=speedY=flexX=flexY=0; coast=returning=false;
  home.classList.remove('dragging');
 }
 function visibility(){
  active=inSight && size>0 && !document.hidden && !detail.open;
  figure.classList.toggle('still',!active);
  if (!active) {suspend();return}
  if (!draw && !unavailable) {
   unavailable=!enhance();
  } else if(draw) {
   if(!reduced.matches) yaw=pitch=0;
   paint();
  }
  if (!reduced.matches) schedule();
 }
 canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault();
  suspend(); draw=null; unavailable=true;
  home.classList.remove('interactive');
  home.removeAttribute('tabindex');
  home.removeAttribute('role');
  home.removeAttribute('aria-label');
 });
 canvas.addEventListener('webglcontextrestored',()=>{
  unavailable=false; visibility();
 });
 new IntersectionObserver(([entry])=>{
  inSight=entry.isIntersecting; visibility();
 }).observe(home);
 new ResizeObserver(([entry])=>{
  const width=entry.contentRect.width;
  if (width!==size) {size=width; visibility()}
 }).observe(home);
 new MutationObserver(visibility).observe(detail,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',visibility);
 reduced.addEventListener('change',()=>{suspend();visibility()});
 poster.draggable=false;
 // Только само полотно захватывает касание. Вокруг него страница прокручивается как обычно.
 home.addEventListener('pointerdown',e=>{
  if (!draw || !active || drag || !e.isPrimary || e.button!==0) return;
  stop(); coast=returning=false; vx=vy=hold=0;
  push(.7,-.85);
  schedule();
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,moved:false};
  home.setPointerCapture(e.pointerId);
  home.classList.add('dragging');
 });
 home.addEventListener('pointermove',e=>{
  if (!draw || !active) return;
  if (!drag) {
   if (e.pointerType!=='mouse' || reduced.matches || e.buttons) return;
   const box=home.getBoundingClientRect();
   targetX=(e.clientX-box.left-box.width*.5)/box.width*.76;
   targetY=(e.clientY-box.top-box.height*.5)/box.height*.58;
   schedule();
   return;
  }
  if (e.pointerId!==drag.id) return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved && hypot(dx,dy)<4) return;
  if(dx===0 && dy===0) return;
  const factor=5.1/size, dt=clamp(e.timeStamp-drag.t,8,90)*.001;
  yaw=angle(yaw+dx*factor); pitch=angle(pitch+dy*factor);
  push(-dx*factor*1.6,-dy*factor*1.6);
  vx=.4*vx+.6*dx*factor/dt; vy=.4*vy+.6*dy*factor/dt;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,moved:true};
  schedule();
 });
 home.addEventListener('pointerleave',()=>{
  targetX=targetY=0;
  if (draw && !drag && !hold && !coast && !reduced.matches) schedule();
 });
 function flick(x,y){
  const limit=min(1,8/max(.001,hypot(x,y)));
  vx=x*limit; vy=y*limit;
  push(.36*vx,.36*vy);
  coast=!reduced.matches && hypot(vx,vy)>.06;
  if (!coast) settle();
  schedule();
 }
 function release(e) {
  if (!drag || drag.id!==e.pointerId) return;
  const moved=drag.moved, age=e.timeStamp-drag.t;
  drag=null; home.classList.remove('dragging');
  if (e.type!=='pointerup'||(moved && age>90)) flick(0,0);
  else if (moved) flick(vx,vy);
  else if(reduced.matches) {yaw=angle(yaw+.37);schedule()}
  else flick(e.clientX<home.getBoundingClientRect().left+size*.5?4:-4,1.1);
 }
 for (const type of ['pointerup','pointercancel','lostpointercapture']) home.addEventListener(type,release);
 home.addEventListener('keydown',e=>{
  if (!draw || drag || e.ctrlKey || e.metaKey || e.altKey) return;
  const keys={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],Enter:[1,0],' ':[1,0],Home:[0,0]};
  if (!Object.hasOwn(keys,e.key)) return;
  e.preventDefault(); stop(); coast=false; hold=0;
  const [x,y]=keys[e.key];
  push(x,y);
  targetX=e.key==='Home'?0:angle(targetX+x*PI/6);
  targetY=e.key==='Home'?0:angle(targetY+y*PI/6);
  if (reduced.matches) {yaw=targetX;pitch=targetY}
  schedule();
 });
})();
