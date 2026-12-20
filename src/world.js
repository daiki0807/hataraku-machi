import * as T from '../vendor/three.js'
const cream=0xfff6db, ink=0x263e51, glass=0x66cbe4, white=0xffffff
const geos=[new T.BoxGeometry(),new T.RoundedBoxGeometry(1,1,1,1,.13),new T.SphereGeometry(.5,14,10),new T.CylinderGeometry(.5,.5,1,16)]
const material=new T.MeshStandardMaterial({roughness:.84})
function group(p,x=0,y=0,z=0){
 const g=new T.Group();p.add(g);g.position.set(x,y,z);return g
}
function shape(p,c,x,y,z,w,h,d,k=1){
 const m=new T.Mesh(geos[k],material);m.userData.c=c;m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m
}
const ball=(...a)=>shape(...a,2), tube=(...a)=>shape(...a,3)
function car(p,x,z,c,truck=false){
 const g=group(p,x,0,z)
 shape(g,c,0,.37,0,1.66,.43,.84)
 if(truck){
  shape(g,cream,-.34,.82,0,1.14,.82,.91)
  shape(g,c,.57,.69,0,.62,.55,.82)
  shape(g,glass,.64,.76,0,.51,.31,.84)
  shape(g,c,-.34,.8,0,1.15,.14,.93,0)
 }else{
  shape(g,c,-.08,.67,0,1.04,.51,.77)
  shape(g,glass,-.08,.69,0,1.07,.29,.79)
  shape(g,c,-.08,.68,0,.09,.35,.81)
 }
 for(const a of [-1,1]){
  shape(g,cream,.82,.42,a*.26,.09,.14,.17)
  for(const b of [-1,1]){
   tube(g,ink,a*.51,.25,b*.4,.43,.15,.43).rotation.x=Math.PI/2
   tube(g,cream,a*.51,.25,b*.49,.2,.03,.2).rotation.x=Math.PI/2
  }
 }
 return g
}
function landscape(p,x,c,i,s,theme){
 const g=group(p,x,0,-2.86);g.rotation.y=-Math.sign(x)*s.angle;g.scale.set(s.width,s.height,s.width)
 const farm=theme==='farm'
 shape(g,farm?0xb58652:0x59c7e8,0,.18,0,4.75,.32,3.68)
 if(i===1){
  shape(g,cream,0,1.32,0,3.85,2.25,2.62)
  for(const a of [-1,1]){
   shape(g,c,a,2.78,0,2.36,.26,3.16).rotation.z=-a*.44
   shape(g,glass,a*1.27,1.57,1.32,.7*s.window,.84,.09)
  }
  shape(g,c,0,1.02,1.32,1.21,1.67,.12)
 }else if(farm){
  for(let j=-2;j<=2;j++)for(let k=-1;k<=1;k++){
   tube(g,0x65b557,j*.79,.87,k, .12,1,.12)
   ball(g,i?0xf9803c:0xe4cd53,j*.79,1.37,k,.61,.7,.61)
   ball(g,0x7ec44d,j*.79+.2,1.05,k,.5,.24,.34)
  }
 }else{
  shape(g,c,0,.7,0,3.73,.82,1.62)
  shape(g,cream,0,1.14,0,3.88,.21,1.71)
  shape(g,white,.52,1.75,0,1.67,1.12,1.31)
  shape(g,glass,.52,1.88,.68,1.4,.52,.08)
  shape(g,c,.52,2.37,0,1.87,.17,1.43)
  tube(g,ink,-.76,2.08,0,.11,1.91,.11)
  shape(g,c,-1.18,2.74,0,.85,.55,.07)
 }
}
function factory(p,x,c,i,s){
 const g=group(p,x,0,-2.88);g.rotation.y=-Math.sign(x)*s.angle;g.scale.set(s.width,s.height,s.width)
 shape(g,0xe0e6db,0,.09,0,4.7,.19,3.35)
 shape(g,cream,0,1.23,0,4.28,2.36,2.83)
 shape(g,c,0,.34,0,4.33,.36,2.88)
 shape(g,c,0,2.46,0,4.57,.36,3.1)
 shape(g,0xffedd4,0,2.68,0,4.13,.1,2.67)
 for(let j=-2;j<=2;j++){
  shape(g,white,j*.76,1.92,1.415,.72,.69,.09)
  shape(g,glass,j*.76,1.92,1.47,.6*s.window,.54,.06)
 }
 shape(g,ink,0,.79,1.45,2.21,1.27,.08)
 for(let j=0;j<4;j++)shape(g,0x9ab8c0,0,1.31-j*.15,1.51,2.07,.136,.09)
 for(const a of [-1,1]){
  for(let j=-1;j<=1;j++)shape(g,glass,a*2.14,1.85,j*.8,.1,.66,.61)
  shape(g,c,a*1.61,.79,1.44,.63,1.24,.17)
  shape(g,glass,a*1.61,1,1.54,.42,.42,.04)
 }
 if(i===0){
  for(let j=0;j<2;j++){
   let h=1.52-j*.45
   tube(g,cream,-1.52+j*.88,2.68+h/2,-.65,.57,h,.57)
   for(let k=0;k<2;k++)tube(g,c,-1.52+j*.88,2.61+h-k*.52,-.65,.61,.2,.61)
  }
  for(let j=0;j<3;j++){
   let xx=-1.85+j%2*.66,yy=.5+Math.floor(j/2)*.64
   shape(g,0xe49852,xx,yy,2,.62,.62,.62)
   shape(g,0xffd18e,xx,yy,2,.15,.64,.64)
  }
 }else if(i===1){
  shape(g,c,0,3,0,2.7,.75,1.42)
  const model=car(g,0,.15,0xff6351);model.position.y=3.34;model.scale.setScalar(1.23)
  car(g,-1.42,2.08,0xffcc4c).scale.setScalar(.84)
 }else{
  for(let j=0;j<5;j++)for(let k=0;k<2;k++)shape(g,0x357b9f,-1.44+j*.72,2.82+k*.27,.55-k*1.08,.68,.1,1.03,0).rotation.x=.27
  for(let j=0;j<2;j++){
   shape(g,[0xffb644,0x46bb97][j],1+j*.72,.63,2,.65,.82,.66)
   shape(g,cream,1+j*.72,1.06,2,.73,.14,.73)
  }
 }
}
function person(p,x,z,c,i,s){
 const g=group(p,x,0,z),body=group(g),head=group(body,0,1.37,0)
 g.scale.setScalar(s.size);head.scale.setScalar(s.head);head.rotation.x=-.21
 const skin=[0xffbc8d,0xec996c,0xffd1a5,0xffc496][i]
 shape(body,c,0,.67,0,.62*s.body,.66,.47)
 shape(body,ink,0,.43,0,.57,.27,.45)
 shape(body,cream,0,.73,.246,.07,.42,.03)
 shape(body,white,.17,.75,.25,.14,.09,.03)
 ball(head,0x51383a,0,.04,-.04,1.13,1.08,1.02)
 ball(head,skin,0,-.02,.1,1.06,.97,1.02)
 const legs=[],arms=[]
 for(const a of [-1,1]){
  ball(head,skin,a*.51,-.04,.08,.21,.27,.19)
  ball(head,ink,a*.195,-.02,.579,.085*s.eye,.14*s.eye,.06)
  ball(head,0xf18570,a*.32,-.13,.49,.14,.067,.055)
  const leg=group(body,a*.17,.42,0);legs.push(leg)
  shape(leg,ink,0,-.16,0,.215,.35*s.limb,.24)
  shape(leg,0x384b5b,0,-.34, .05,.26,.17,.36)
  const arm=group(body,a*.34,.89,0);arms.push(arm)
  shape(arm,c,0,-.18,0,.22,.36*s.limb,.28)
  ball(arm,cream,0,-.412,0,.24,.26,.25)
 }
 ball(head,0x813e39,0,-.15,.591,.117,.055,.036)
 ball(head,c,0,.33,0,1.23,.83,1.17)
 tube(head,c,0,.24,.055,1.34,.13,1.39)
 shape(head,white,0,.48,.548,.28,.22,.046)
 shape(head,c,0,.48,.58,.16,.055,.025);shape(head,c,0,.48,.58,.055,.159,.025)
 if(i===2)for(const a of [-1,1])ball(head,0x573f3d,a*.49,-.17,-.14,.36,.45,.36)
 return {g,legs,arms,body}
}
// One draw call per primitive, including all moving parts.
export function world(data,s,pins,tap){
 const host=document.querySelector('#world'),scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,7,-7,.1,100)
 const r=new T.WebGLRenderer({alpha:true,antialias:true});host.append(r.domElement)
 const sun=new T.DirectionalLight(0xfff2da),sky=new T.HemisphereLight(0xfffaff,0xffe8da)
 scene.add(sun,sky)
 const shadows=new T.MeshBasicMaterial({color:0x384a59,transparent:true,depthWrite:false})
 const root=new T.Group(),batches=[],v=new T.Vector3()
 let people,cars,hero,elapsed=0,last=0,target=-1,route=[],busy=false,legTime=0
 function rebuild(){
  let old=hero?.g.position.clone()
  root.clear();for(const {mesh} of batches){scene.remove(mesh);mesh.dispose()}batches.length=0
  geos[1].dispose();geos[1]=new T.RoundedBoxGeometry(1,1,1,1,s.round)
  shadows.opacity=s.shadow
  sky.intensity=s.light;sun.intensity=s.sun;sun.position.set(s.direction,10,5)
  shape(root,0x4eb897,0,-.69,0,19*s.land,.95*s.thick,11.8)
  shape(root,s.grass,0,-.2,0,19.1*s.land,.45,11.9)
  shape(root,0xfff2ce,0,.032,0,16,.08,9.7)
  shape(root,0x95d881,0,.085,.82,14.9,.05,.65)
  shape(root,0x839aa4,0,.071,3.37,19*s.land,.07,2.12*s.road,0)
  for(let j=-9;j<=9;j++)if(Math.abs(j)>1)shape(root,cream,j,.112,3.37,.54,.018,.089,0)
  for(let j=-2;j<=2;j++)shape(root,white,j*.37,.115,3.37,.21,.02,1.7*s.road,0)
  for(const x of [-5.4,0,5.4])shape(root,0xfff2ce,x,.115,1.18,1.99,.03,1.3)
  for(let i=0;i<s.trees;i++){
   const x=[-8.42,8.42,-8.48,8.48,-2.74,2.74,-7,7,-8.4,8.4,-4.5,4.5][i],z=[-3.74,-3.74,.62,.62,-4.63,-4.63,5.1,5.1,-1.35,-1.35,5.2,5.2][i]
   const tree=group(root,x,0,z);tree.scale.setScalar(s.tree*(i<6?1:.58))
   tube(tree,0x99684b,0,.6,0,.27,1.2,.27)
   ball(tree,i%3?0x39b97f:0x64c967,0,1.5,0,1.45,1.95,1.45)
   ball(tree,0x9ad977,.27,1.91,.23,.78,.99,.83)
  }
  for(let i=0;i<32;i++){
   let x=(i%8-3.5)*.64+(i%16<8?-3:3)
   if(Math.abs(x)<1.13||Math.abs(x)>4.3)continue
   let z=i<16?.82:5.23
   ball(root,0x60be69,x,.18,z,.75,.43,.63)
   ball(root,[0xffce42,white,0xff857b][i%3],x,.38,z+.1,.21,.18,.21)
  }
  people=data.missions.map((m,i)=>{
   const x=(i-1)*s.spacing
   if(data.theme==='factory')factory(root,x,m.color,i,s)
   else landscape(root,x,m.color,i,s,data.theme)
   return person(root,x,.25,m.color,i,s)
  })
  hero=person(root,-2.5,1.78,0xffb920,3,s)
  if(old)hero.g.position.copy(old)
  cars=Array.from({length:s.cars},(_,i)=>car(root,0,3.37,[0xff7658,0x38abd4,0xffcc28][i],i===0))
  for(const {g} of [...people,hero,...cars.map(g=>({g}))]){
   const shade=tube(g,0xffffff,.09,g===hero?.144:cars.includes(g)?.003:.1,.05,cars.includes(g)?1.8:1.18,.008,.88)
   shade.userData.shadow=true
  }
  for(const [i,geo] of geos.entries()){
   const parts=[];root.traverse(o=>{if(o.geometry===geo&&!o.userData.shadow)parts.push(o)})
   const mesh=new T.InstancedMesh(geo,material,parts.length);mesh.frustumCulled=false
   parts.forEach((o,j)=>mesh.setColorAt(j,new T.Color(o.userData.c)))
   scene.add(mesh);batches.push({parts,mesh})
  }
  const parts=[];root.traverse(o=>{if(o.userData.shadow)parts.push(o)})
  const mesh=new T.InstancedMesh(geos[3],shadows,parts.length);mesh.frustumCulled=false
  scene.add(mesh);batches.push({parts,mesh})
  resize()
 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  r.setPixelRatio(Math.min(devicePixelRatio,s.pixel));r.setSize(w,h)
  let a=s.pitch*Math.PI/180,b=s.yaw*Math.PI/180
  const half=Math.max(10.5,7.45*w/h)/s.zoom
  Object.assign(cam,{left:-half,right:half,top:half*h/w,bottom:-half*h/w})
  cam.position.set(s.cx+30*Math.cos(a)*Math.sin(b),s.cy+30*Math.sin(a),30*Math.cos(a)*Math.cos(b))
  cam.lookAt(s.cx,s.cy,0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 }
 function project(g,y){
  v.copy(g.position);v.y+=y*s.size;v.project(cam)
  return [(v.x+1)*host.clientWidth/2,(1-v.y)*host.clientHeight/2]
 }
 host.onclick=e=>{
  const rect=host.getBoundingClientRect()
  for(const [i,{g}] of people.entries()){
   const [x,y]=project(g,1)
   if(Math.hypot(e.clientX-rect.left-x,e.clientY-rect.top-y)<Math.min(s.hit,host.clientWidth*.12)){tap(i);break}
  }
 }
 function walk(i,fn){
  if(busy)return
  busy=true;target=i
  const x=people[i].g.position.x
  route=[new T.Vector3(hero.g.position.x,0,1.78),new T.Vector3(x,0,1.78),new T.Vector3(x+(i===2?-1:1)*.82*s.distance,0,.25+.62*s.distance)]
  finish=fn
 }
 let finish
 function frame(now){
  requestAnimationFrame(frame)
  if(now-last<1000/(busy&&!route.length?Math.min(10,s.fps):s.fps)-1||document.hidden)return
  const dt=Math.min(.08,(now-last)/1000);last=now;elapsed+=dt
  const pos=hero.g.position
  if(route.length){
   const d=v.subVectors(route[0],pos),length=d.length()
   if(length<s.speed*dt){pos.copy(route.shift())
    if(!route.length){hero.g.rotation.y=Math.PI+(target===2?-1:1)*.92;finish()}
   }else{
    const a=Math.atan2(d.x,d.z)-hero.g.rotation.y
    hero.g.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*s.turn)
    pos.addScaledVector(d,s.speed*dt/length);legTime+=dt*s.speed*s.stride
   }
  }else if(!busy)hero.g.rotation.y=0
  const swing=route.length?Math.sin(legTime):0
  hero.body.position.y=.12+Math.abs(swing)*s.bounce
  hero.legs.forEach((l,j)=>{l.rotation.x=swing*(j?1:-1)*s.swing;hero.arms[j].rotation.x=-l.rotation.x})
  people.forEach(({g,arms,body},i)=>{
   const [x,y]=project(g,1.52+s.head*.63)
   const p=pins[i]
   p.style.left=x+'px';p.style.top=(y-14)+'px'
   body.position.y=.1+Math.sin(elapsed*2+i)*.023
   arms[1].rotation.z=p.disabled?.16:2.22+.37*Math.sin(elapsed*s.wave+i)
   g.rotation.y=busy&&target===i?(i===2?-1:1)*.92:(1-i)*.28
  })
  cars.forEach((g,i)=>{g.position.x=(elapsed*s.drive+3.6+i*17/cars.length)%17-8.5;g.position.y=.12})
  root.updateMatrixWorld()
  for(const {parts,mesh} of batches){
   parts.forEach((o,j)=>mesh.setMatrixAt(j,o.matrixWorld));mesh.instanceMatrix.needsUpdate=true
  }
  r.render(scene,cam)
 }
 rebuild();new ResizeObserver(resize).observe(host);requestAnimationFrame(frame)
 return {walk,rebuild,release(){busy=false;hero.g.position.z=1.78;hero.g.position.x=(target-1)*s.spacing+(target===2?-2:2);target=-1},reset(){hero.g.position.x=-2.5}}
}
