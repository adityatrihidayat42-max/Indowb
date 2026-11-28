import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js";

const canvas = document.querySelector("#scene");
if (!canvas) throw new Error("Canvas #scene tidak ditemukan");

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
camera.position.set(0, 8.8, 15.8);
camera.lookAt(0, .35, 0);
scene.add(new THREE.HemisphereLight(0xe5ffff, 0x54765e, 2.1));
const sun = new THREE.DirectionalLight(0xfff1d4, 3.2);
sun.position.set(-6, 12, 8); sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left = -10; sun.shadow.camera.right = 10;
sun.shadow.camera.top = 10; sun.shadow.camera.bottom = -10;
scene.add(sun);

const island = new THREE.Group();
scene.add(island);
const material = (color, roughness=.9) => new THREE.MeshStandardMaterial({ color, roughness });
const sea = new THREE.Mesh(new THREE.CircleGeometry(5.15, 96), new THREE.MeshStandardMaterial({color:0x27c9c3,roughness:.48}));
sea.rotation.x=-Math.PI/2; sea.position.y=-.42; sea.scale.set(1.13,.82,1); sea.receiveShadow=true; island.add(sea);

const outline = [[-3.2,-.4],[-2.6,-1.75],[-1.2,-2.05],[.35,-1.95],[1.9,-1.35],[2.65,-.2],[2.55,1.15],[1.45,2.05],[-.25,2.2],[-1.85,1.75],[-2.8,.75]];
const shape = new THREE.Shape();
outline.forEach(([x,z],i)=> i ? shape.lineTo(x,z) : shape.moveTo(x,z));
shape.closePath();
const landGeo = new THREE.ExtrudeGeometry(shape,{depth:.38,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.09,bevelThickness:.1});
landGeo.rotateX(-Math.PI/2);
const land = new THREE.Mesh(landGeo,material(0x79ce78));
land.position.y=-.1; land.castShadow=true; land.receiveShadow=true; island.add(land);

const edge = new THREE.Mesh(new THREE.TorusGeometry(2.65,.055,8,100),material(0xf0d48b));
edge.rotation.x=Math.PI/2; edge.position.y=-.03; edge.scale.set(1.08,.76,1); island.add(edge);

const green = [0x4f9b5c,0x63ad61,0x8acb75,0x3c8557].map(c=>material(c));
function tree(x,z,s=1,i=0){
 const g=new THREE.Group();g.position.set(x,.18,z);g.scale.setScalar(s);
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,.36,7),material(0x80543a));trunk.position.y=.18;trunk.castShadow=true;g.add(trunk);
 for(let k=0;k<3;k++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(.22+(k===0?.07:0),1),green[(i+k)%green.length]);crown.position.set((k-1)*.11,.42+(k%2)*.12,0);crown.scale.set(1,1.1,1);crown.castShadow=true;g.add(crown);}
 island.add(g);
}
function block(w,h,d,color,x,y,z){
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;island.add(m);return m;
}
function makeLandmark(index){
 const stone=material(0xbec2b8), roof=material(0x606d70), dark=material(0x34464a);
 if(index===3){
   // Jakarta: low modern city blocks and a central national monument.
   block(1.15,.16,.9,0x858b85,.05,.34,-.05);
   block(.16,.72,.16,0xe6e0cc,-.42,.72,-.28);block(.16,.72,.16,0xe6e0cc,.42,.72,-.28);
   block(1.05,.12,.2,0xd7d2c1,0,.99,-.28);
   const roofCone=new THREE.Mesh(new THREE.ConeGeometry(.24,.48,4),roof);roofCone.position.set(0,1.28,-.28);roofCone.rotation.y=Math.PI/4;island.add(roofCone);
   const tower=block(.23,1.25,.23,0xf1e4c6,.9,.82,.7);
   const flame=new THREE.Mesh(new THREE.ConeGeometry(.17,.34,8),material(0xe9a64f));flame.position.set(.9,1.62,.7);island.add(flame);
   for(let i=0;i<5;i++){block(.36,.3+(i%2)*.2,.34,0x719ba0,-1.35+i*.56,.28+(i%2)*.1,.65);}
 } else if(index===0){
   // West Java: volcanic hills and heritage pavilion.
   for(let i=0;i<3;i++){const hill=new THREE.Mesh(new THREE.ConeGeometry(.9+i*.15,1.2+i*.18,7),material([0x537f5b,0x668d61,0x789d6a][i]));hill.position.set(-1.5+i*1.35,.42,-.8);hill.castShadow=true;island.add(hill);}
   block(.9,.12,.55,0xe8dfc7,.2,.6,.55);for(const x of [-.3,.2,.7])block(.08,.52,.08,0xe8dfc7,x,.85,.55);
 } else if(index===1){
   // Papua: mountain ridge and traditional village houses.
   for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.7,1.6+(i%2)*.5,6),material(0x63866c));m.position.set(-2+i*1.25,.55,-.95);m.castShadow=true;island.add(m);}
   for(let i=0;i<3;i++){block(.45,.35,.4,0xc9a878,-.8+i*.8,.34,.8);const r=new THREE.Mesh(new THREE.ConeGeometry(.38,.42,4),material(0x76513b));r.position.set(-.8+i*.8,.72,.8);r.rotation.y=Math.PI/4;island.add(r);}
 } else {
   // Borneo: forest canopy and river village.
   for(let i=0;i<7;i++)tree(-1.8+(i%4)*.9,-.9+Math.floor(i/4)*.9,.9,i);
   block(1.25,.24,.42,0x9a7955,0,.34,.8);
 }
}
const treePositions=[[-2.05,.25],[-1.75,1.15],[-1.1,-.85],[-.65,1.35],[.65,1.35],[1.55,.95],[1.9,.05],[1.25,-1.05],[-.9,-1.35],[.15,-1.45]];
treePositions.forEach(([x,z],i)=>tree(x,z,.8+(i%3)*.12,i));
makeLandmark(3);

const clouds=[];
const cloudMat=new THREE.MeshStandardMaterial({color:0xfff7e7,roughness:1});
for(let i=0;i<9;i++){
 const c=new THREE.Group();
 for(let j=0;j<4;j++){const puff=new THREE.Mesh(new THREE.SphereGeometry(.19+(j%2)*.05,10,8),cloudMat);puff.position.set((j-1.5)*.22,(j%2)*.08,0);c.add(puff);}
 c.position.set(Math.cos(i*2.4)*4.7,1.6+(i%3)*.35,Math.sin(i*2.4)*3.5);scene.add(c);clouds.push(c);
}
let targetRotation=-.2,drag=false,lastX=0,lastY=0,selected=3;
const palettes=[
 {land:0x79ce78,sea:0x27c9c3,sky:["#20b7c4","#63d8c4"]},
 {land:0x83b86e,sea:0x31bfc5,sky:["#3159d5","#64d9db"]},
 {land:0x579a68,sea:0x2dbbb8,sky:["#c63d9d","#f5ad80"]},
 {land:0x79ce78,sea:0x27c9c3,sky:["#b82fa4","#f6a18c"]}
];
function changeDestination(index){
 selected=Math.max(0,Math.min(3,Number(index)||0));
 const p=palettes[selected];
 land.material.color.setHex(p.land);sea.material.color.setHex(p.sea);
 document.documentElement.style.setProperty("--sky",p.sky[0]);
 document.documentElement.style.setProperty("--sky2",p.sky[1]);
 targetRotation=[-.35,.2,.55,-.2][selected];
}
window.addEventListener("destination-change",e=>changeDestination(e.detail));
window.addEventListener("focus-landmark",e=>{island.rotation.y+=Number(e.detail)*.08;});
canvas.addEventListener("pointerdown",e=>{drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture?.(e.pointerId);});
canvas.addEventListener("pointermove",e=>{if(!drag)return;targetRotation+=(e.clientX-lastX)*.006;camera.position.y=THREE.MathUtils.clamp(camera.position.y-(e.clientY-lastY)*.012,6.5,11);lastX=e.clientX;lastY=e.clientY;});
canvas.addEventListener("pointerup",()=>drag=false);canvas.addEventListener("pointercancel",()=>drag=false);
canvas.addEventListener("wheel",e=>{e.preventDefault();camera.position.z=THREE.MathUtils.clamp(camera.position.z+(e.deltaY>0?.6:-.6),12,20);},{passive:false});
function resize(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(canvas.parentElement);addEventListener("resize",resize);resize();
const clock=new THREE.Clock();
renderer.setAnimationLoop(()=>{const t=clock.getElapsedTime();if(!drag)island.rotation.y+=(targetRotation-island.rotation.y)*.025;island.position.y=Math.sin(t*.7)*.08;clouds.forEach((c,i)=>{c.position.x+=Math.sin(t*.12+i)*.0008;c.position.y+=Math.sin(t*.5+i)*.001;});renderer.render(scene,camera);});
changeDestination(3);
