import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js";
const canvas=document.querySelector("#scene");
if(!canvas) throw new Error("Missing #scene canvas");
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(36,1,.1,120);camera.position.set(0,8.8,18);camera.lookAt(0,0,0);
scene.add(new THREE.HemisphereLight(0xdffaff,0x71805c,2.0));
const sun=new THREE.DirectionalLight(0xfff0d2,3.0);sun.position.set(-8,13,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const world=new THREE.Group();scene.add(world);const skyObjects=new THREE.Group();scene.add(skyObjects);
const mat=(c,r=.88)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const M={sea:mat(0x47d6c6,.55),sand:mat(0xe9d28e),grass:mat(0x78c76f),grass2:mat(0x4c995d),leaf:mat(0x398b50),leaf2:mat(0x63ad5c),trunk:mat(0x815638),rock:mat(0x718d89),white:mat(0xf6f3e8),roof:mat(0x8d5943),wood:mat(0x986e4c),road:mat(0x9b9a86),snow:mat(0xf7ffff),water:mat(0x5ac8d1)};
function mesh(g,m,x,y,z,parent=world){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function box(x,y,z,w,h,d,c,parent=world){return mesh(new THREE.BoxGeometry(w,h,d),mat(c),x,y,z,parent)}
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,.1,z);g.scale.setScalar(s);world.add(g);mesh(new THREE.CylinderGeometry(.07,.11,.55,7),M.trunk,0,.27,0,g);for(let i=0;i<4;i++){const a=mesh(new THREE.IcosahedronGeometry(.36+(i%2)*.08,1),i%2?M.leaf:M.leaf2,(i%2-.5)*.18,.58+(i>>1)*.22,(i%3-.8)*.12,g);a.scale.set(1,1.15,1)}}
function cloud(x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);skyObjects.add(g);for(let i=0;i<5;i++)mesh(new THREE.SphereGeometry(.28+(i%2)*.08,12,9),M.white,(i-2)*.32,(i%2)*.13,0,g);return g}
const clouds=[];for(let i=0;i<15;i++)clouds.push(cloud(Math.cos(i*2.4)*8,2.3+(i%3)*.55,Math.sin(i*2.4)*6,.7+(i%3)*.25));
let landGroup=new THREE.Group();world.add(landGroup);
function clearLand(){world.remove(landGroup);landGroup=new THREE.Group();world.add(landGroup)}
function add(parent,g,m,x,y,z){return mesh(g,m,x,y,z,parent)}
function islandBase(){
 add(landGroup,new THREE.CylinderGeometry(4.7,4.2,.5,64),M.sea,0,-.2,0).scale.set(1.25,.5,.82);
 const ground=add(landGroup,new THREE.CylinderGeometry(3.15,2.9,.55,11),M.sand,0,.02,0);ground.scale.set(1.05,.55,.78);
 const top=add(landGroup,new THREE.CylinderGeometry(3.02,2.95,.35,11),M.grass,0,.27,0);top.scale.set(1.05,.55,.78);
 for(let i=0;i<15;i++){let a=i*2.399,r=1.1+(i%4)*.39;tree(Math.cos(a)*r,Math.sin(a)*r,.65+(i%3)*.15)}
}
function mountain(x,z,h,r,c,snow=false){const g=new THREE.ConeGeometry(r,h,7);const o=add(landGroup,g,mat(c),x,h/2+.35,z);o.rotation.y=.25;if(snow){const cap=add(landGroup,new THREE.ConeGeometry(r*.34,h*.28,7),M.snow,x,h*.84+.35,z);cap.rotation.y=.25}}
function house(x,z,s=1,color=0x9a6949){const g=new THREE.Group();g.position.set(x,.35,z);g.scale.setScalar(s);landGroup.add(g);add(g,new THREE.BoxGeometry(.85,.55,.75),mat(color),0,.28,0);const r=add(g,new THREE.ConeGeometry(.72,.48,4),M.roof,0,.78,0);r.rotation.y=Math.PI/4;add(g,new THREE.BoxGeometry(.12,.35,.08),M.wood,0,.18,.4)}
function pavilion(x,z){box(x,.58,z,1.25,.25,.8,0xf0e7d1,landGroup);for(const dx of [-.47,-.16,.16,.47])box(x+dx,.98,z,.09,.65,.09,0xf4eee0,landGroup);box(x,1.34,z,1.5,.12,.98,0xe9e2d2,landGroup);const roof=add(landGroup,new THREE.ConeGeometry(.86,.42,4),mat(0x626e70),x,1.58,z);roof.rotation.y=Math.PI/4}
function monas(){box(0,.5,0,.5,.35,.5,0xe8dfc9,landGroup);box(0,1.15,0,.19,1.1,.19,0xf5f0dd,landGroup);const tip=add(landGroup,new THREE.ConeGeometry(.19,.35,8),mat(0xf2b84f),0,1.88,0);box(0,.31,0,1.05,.13,.8,0xb7ad8f,landGroup)}
function westJava(){islandBase();mountain(-1.7, -.65,2.3,1.05,0x567f65);mountain(-.2,-1.0,2.8,1.25,0x638d6b);mountain(1.45,-.7,1.8,.95,0x729b72);pavilion(.2,.65);for(let i=0;i<5;i++)tree(-2.3+i*.95,1.15+(i%2)*.35,.9);house(2,.4,.8,0xd8c4a0)}
function papua(){islandBase();mountain(-1.4,-1.0,4.4,1.65,0x719c9b,true);mountain(.65,-1.3,3.7,1.45,0x5d8989,true);for(let i=0;i<5;i++)mountain(-2.2+i*1.1,.05,1.1,.65,0x477d55);for(let i=0;i<4;i++)house(-1.5+i*.95,.9+(i%2)*.28,.95,0xb88c5b);for(let i=0;i<7;i++)tree(-2.5+(i%4)*1.35,.15+Math.floor(i/4)*1.1,.95)}
function borneo(){islandBase();mountain(-1.4,-1.15,2.4,1.5,0x628b7d);mountain(1.0,-1.3,2.0,1.3,0x789d88);for(let i=0;i<5;i++)tree(-2.5+i*1.2,-.1,.95);for(let i=0;i<3;i++)tree(-2+i*1.9,1.25,1.1);
 const g=new THREE.Group();g.position.set(.15,.48,.4);landGroup.add(g);add(g,new THREE.BoxGeometry(1.55,.65,.85),mat(0x9e7955),0,.5,0);for(let i=0;i<5;i++)add(g,new THREE.CylinderGeometry(.035,.045,1.15,6),M.wood,-.62+i*.31,.1,.3);const roof=add(g,new THREE.ConeGeometry(1.05,.65,4),mat(0x79523d),0,1.15,0);roof.rotation.y=Math.PI/4;
 // orangutan silhouette
 const animal=add(landGroup,new THREE.SphereGeometry(.24,12,10),mat(0x9c6039),1.8,.6,.7);animal.scale.set(1,.85,1)}
function jakarta(){islandBase();for(let i=0;i<5;i++)box(-2+i*.85,.55,-.55,.7,.65+(i%2)*.5,.65,[0xe5d6bd,0xc9d8d2,0xd7c4a9][i%3],landGroup);pavilion(-1.25,.35);monas();for(let i=0;i<5;i++)tree(-2.1+i*.95,1.15,.8);box(1.8,.52,.25,1.0,.45,.8,0xe6bd83,landGroup)}
const data=[{build:westJava,sky:["#159cac","#70d7c1"],camera:[0,8.8,18],look:[0,.2,0]},{build:papua,sky:["#3159d5","#64d9db"],camera:[0,8.5,17],look:[0,.45,0]},{build:borneo,sky:["#c63d9d","#f5ad80"],camera:[0,8.2,16.5],look:[0,.4,0]},{build:jakarta,sky:["#b82fa4","#f6a18c"],camera:[0,8.7,17.5],look:[0,.35,0]}];
let current=-1,drag=false,lastX=0,lastY=0,rot=0,zoom=0,camTarget=new THREE.Vector3(0,8.7,17.5);
function setDestination(n){n=(Number(n)+4)%4;if(n===current)return;current=n;clearLand();data[n].build();const d=data[n];document.documentElement.style.setProperty("--sky",d.sky[0]);document.documentElement.style.setProperty("--sky2",d.sky[1]);camTarget.set(...d.camera);camera.userData.look=new THREE.Vector3(...d.look);rot=[-.12,.12,.35,-.18][n];}
window.addEventListener("destination-change",e=>setDestination(e.detail));window.addEventListener("focus-landmark",e=>{zoom=Math.min(.8,zoom+.18);});
canvas.addEventListener("pointerdown",e=>{drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener("pointermove",e=>{if(!drag)return;rot+=(e.clientX-lastX)*.006;zoom=THREE.MathUtils.clamp(zoom-(e.clientY-lastY)*.003,-.2,1.4);lastX=e.clientX;lastY=e.clientY});canvas.addEventListener("pointerup",()=>drag=false);canvas.addEventListener("pointercancel",()=>drag=false);
function resize(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w/h<.8?43:36;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(canvas.parentElement);addEventListener("resize",resize);resize();
let start=performance.now();renderer.setAnimationLoop(now=>{const t=(now-start)/1000;world.rotation.y+=(rot-world.rotation.y)*.025;world.position.y=Math.sin(t*.7)*.08;const targetZ=camTarget.z-zoom*2.4;camera.position.x+=(camTarget.x-camera.position.x)*.018;camera.position.y+=(camTarget.y-camera.position.y)*.018;camera.position.z+=(targetZ-camera.position.z)*.018;camera.lookAt(camera.userData.look||new THREE.Vector3(0,0,0));skyObjects.children.forEach((c,i)=>{c.position.x+=Math.sin(t*.18+i)*.0007;c.position.y+=Math.sin(t*.6+i)*.0015});renderer.render(scene,camera)});
setDestination(0);
